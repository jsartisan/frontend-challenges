```ts index.ts 
export type PollOptions<T> = {
  until: (value: T) => boolean;
  interval: number | ((attempt: number) => number);
  timeout?: number;
  signal?: AbortSignal;
};

export class PollTimeoutError extends Error {}

export function poll<T>(
  task: (attempt: number) => T | Promise<T>,
  options: PollOptions<T>,
): Promise<T> {}
```

```ts index.test.ts 
import { poll, PollTimeoutError } from "./index";

// A task that answers with the next status from the list on each attempt
// and records the fake time each attempt started.
function statuses(list: string[]) {
  const starts: number[] = [];
  const task = jest.fn((attempt: number) => {
    starts.push(Date.now());
    return Promise.resolve(list[Math.min(attempt, list.length) - 1]);
  });
  return { task, starts };
}

const isDone = (s: string) => s === "done";

describe("poll", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(0);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("runs the first attempt right away with attempt number 1", () => {
    const { task } = statuses(["done"]);
    poll(task, { until: isDone, interval: 1000 });
    expect(task).toHaveBeenCalledTimes(1);
    expect(task).toHaveBeenCalledWith(1);
  });

  test("resolves with the first value that passes until", async () => {
    const { task } = statuses(["done"]);
    await expect(poll(task, { until: isDone, interval: 1000 })).resolves.toBe("done");
    expect(task).toHaveBeenCalledTimes(1);
  });

  test("waits interval ms between attempts and stops once until passes", async () => {
    const { task, starts } = statuses(["queued", "running", "done", "never"]);
    const result = poll(task, { until: isDone, interval: 1000 });

    await jest.advanceTimersByTimeAsync(5000);

    await expect(result).resolves.toBe("done");
    expect(task.mock.calls.map((c) => c[0])).toEqual([1, 2, 3]);
    expect(starts).toEqual([0, 1000, 2000]);
  });

  test("waits after the previous attempt settles, so attempts never overlap", async () => {
    const starts: number[] = [];
    let active = 0;
    let maxActive = 0;
    const task = jest.fn((attempt: number) => {
      starts.push(Date.now());
      active++;
      maxActive = Math.max(maxActive, active);
      return new Promise<number>((resolve) =>
        setTimeout(() => {
          active--;
          resolve(attempt);
        }, 300),
      );
    });

    const result = poll(task, { until: (n) => n === 3, interval: 1000 });
    await jest.advanceTimersByTimeAsync(5000);

    await expect(result).resolves.toBe(3);
    expect(starts).toEqual([0, 1300, 2600]);
    expect(maxActive).toBe(1);
  });

  test("accepts a task that returns a plain value", async () => {
    let n = 0;
    const result = poll(() => ++n, { until: (v) => v >= 2, interval: 50 });
    await jest.advanceTimersByTimeAsync(100);
    await expect(result).resolves.toBe(2);
  });

  test("interval can be a function of the attempt that just finished", async () => {
    const { task, starts } = statuses(["a", "b", "c", "done"]);
    const interval = jest.fn((attempt: number) => 100 * 2 ** (attempt - 1));

    const result = poll(task, { until: isDone, interval });
    await jest.advanceTimersByTimeAsync(10_000);

    await expect(result).resolves.toBe("done");
    expect(interval.mock.calls.map((c) => c[0])).toEqual([1, 2, 3]);
    expect(starts).toEqual([0, 100, 300, 700]);
  });

  test("rejects with the task's error and stops polling", async () => {
    const err = new Error("500");
    const task = jest
      .fn<Promise<string>, [number]>()
      .mockResolvedValueOnce("running")
      .mockRejectedValueOnce(err)
      .mockResolvedValue("done");

    const result = poll(task, { until: isDone, interval: 100 });
    result.catch(() => {});
    await jest.advanceTimersByTimeAsync(1000);

    await expect(result).rejects.toBe(err);
    expect(task).toHaveBeenCalledTimes(2);
  });

  test("returns a rejected promise if the task throws synchronously", async () => {
    const err = new Error("boom");
    let result!: Promise<unknown>;
    expect(() => {
      result = poll(
        () => {
          throw err;
        },
        { until: () => true, interval: 100 },
      );
    }).not.toThrow();
    await expect(result).rejects.toBe(err);
  });

  test("rejects with the error if until throws", async () => {
    const err = new TypeError("bad shape");
    const task = jest.fn(() => Promise.resolve("x"));
    const result = poll(task, {
      until: () => {
        throw err;
      },
      interval: 100,
    });
    await expect(result).rejects.toBe(err);
    await jest.advanceTimersByTimeAsync(1000);
    expect(task).toHaveBeenCalledTimes(1);
  });

  test("rejects with PollTimeoutError when time runs out", async () => {
    const { task, starts } = statuses(["running"]);
    const result = poll(task, { until: isDone, interval: 1000, timeout: 2500 });
    result.catch(() => {});

    await jest.advanceTimersByTimeAsync(2499);
    expect(task).toHaveBeenCalledTimes(3);

    await jest.advanceTimersByTimeAsync(1);
    const error = await result.then(
      () => null,
      (e) => e,
    );
    expect(error).toBeInstanceOf(PollTimeoutError);
    expect(error).toBeInstanceOf(Error);
    expect(error.name).toBe("PollTimeoutError");
    expect(error.message).toBe("Polling timed out after 2500ms");

    await jest.advanceTimersByTimeAsync(5000);
    expect(starts).toEqual([0, 1000, 2000]);
  });

  test("times out while an attempt is still running and ignores its late result", async () => {
    const task = jest.fn(
      () => new Promise<string>((resolve) => setTimeout(() => resolve("done"), 5000)),
    );
    const result = poll(task, { until: isDone, interval: 100, timeout: 1000 });
    result.catch(() => {});

    await jest.advanceTimersByTimeAsync(1000);
    await expect(result).rejects.toBeInstanceOf(PollTimeoutError);
    await jest.advanceTimersByTimeAsync(10_000);
    expect(task).toHaveBeenCalledTimes(1);
  });

  test("never times out when timeout is not given", async () => {
    const { task } = statuses(["running"]);
    const settled = jest.fn();
    poll(task, { until: isDone, interval: 1000 }).then(settled, settled);

    await jest.advanceTimersByTimeAsync(60_000);
    expect(settled).not.toHaveBeenCalled();
    expect(task).toHaveBeenCalledTimes(61);
  });

  test("rejects with the abort reason when the signal aborts", async () => {
    const { task } = statuses(["running"]);
    const controller = new AbortController();
    const result = poll(task, { until: isDone, interval: 1000, signal: controller.signal });
    result.catch(() => {});

    await jest.advanceTimersByTimeAsync(1500);
    const reason = new Error("user left the page");
    controller.abort(reason);

    await expect(result).rejects.toBe(reason);
    await jest.advanceTimersByTimeAsync(10_000);
    expect(task).toHaveBeenCalledTimes(2);
  });

  test("does not call the task if the signal is already aborted", async () => {
    const task = jest.fn(() => "done");
    const controller = new AbortController();
    const reason = new Error("too late");
    controller.abort(reason);

    await expect(
      poll(task, { until: isDone, interval: 100, signal: controller.signal }),
    ).rejects.toBe(reason);
    expect(task).not.toHaveBeenCalled();
  });

  test("leaves no timers or abort listeners behind once settled", async () => {
    const { task } = statuses(["running", "done"]);
    const controller = new AbortController();
    const add = jest.spyOn(controller.signal, "addEventListener");
    const remove = jest.spyOn(controller.signal, "removeEventListener");

    const result = poll(task, {
      until: isDone,
      interval: 100,
      timeout: 10_000,
      signal: controller.signal,
    });
    await jest.advanceTimersByTimeAsync(100);

    await expect(result).resolves.toBe("done");
    expect(jest.getTimerCount()).toBe(0);
    expect(add).toHaveBeenCalledTimes(1);
    expect(remove).toHaveBeenCalledWith(add.mock.calls[0][0], add.mock.calls[0][1]);
  });

  test("each call polls on its own", async () => {
    const a = statuses(["x", "done"]);
    const b = statuses(["x", "x", "done"]);
    const ra = poll(a.task, { until: isDone, interval: 100 });
    const rb = poll(b.task, { until: isDone, interval: 300 });

    await jest.advanceTimersByTimeAsync(1000);
    await expect(ra).resolves.toBe("done");
    await expect(rb).resolves.toBe("done");
    expect(a.starts).toEqual([0, 100]);
    expect(b.starts).toEqual([0, 300, 600]);
  });
});
```


