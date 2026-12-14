```ts index.ts 
export type RateLimitOptions = {
  limit: number;
  interval: number;
};

export type RateLimited<Args extends unknown[], T> = ((...args: Args) => Promise<T>) & {
  readonly queued: number;
};

export function rateLimit<Args extends unknown[], T>(
  fn: (...args: Args) => T | Promise<T>,
  options: RateLimitOptions,
): RateLimited<Args, T> {}
```

```ts index.test.ts 
import { rateLimit } from "./index";

// Records the fake time at which each call of fn started.
function tracked<T>(result: (n: number) => T | Promise<T> = (n) => n as T) {
  const starts: number[] = [];
  const fn = jest.fn((n: number) => {
    starts.push(Date.now());
    return result(n);
  });
  return { fn, starts };
}

describe("rateLimit", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(0);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("throws a RangeError for bad options", () => {
    const fn = () => 1;
    expect(() => rateLimit(fn, { limit: 0, interval: 1000 })).toThrow(RangeError);
    expect(() => rateLimit(fn, { limit: 1.5, interval: 1000 })).toThrow(RangeError);
    expect(() => rateLimit(fn, { limit: NaN, interval: 1000 })).toThrow(RangeError);
    expect(() => rateLimit(fn, { limit: 2, interval: 0 })).toThrow(RangeError);
    expect(() => rateLimit(fn, { limit: 2, interval: -5 })).toThrow(RangeError);
    expect(() => rateLimit(fn, { limit: 2, interval: Infinity })).toThrow(RangeError);
  });

  test("calls within the limit start right away with their arguments", async () => {
    const fn = jest.fn((a: number, b: number) => a + b);
    const add = rateLimit(fn, { limit: 2, interval: 1000 });

    const first = add(1, 2);
    const second = add(3, 4);

    expect(fn).toHaveBeenCalledTimes(2);
    expect(fn).toHaveBeenNthCalledWith(1, 1, 2);
    expect(fn).toHaveBeenNthCalledWith(2, 3, 4);
    await expect(first).resolves.toBe(3);
    await expect(second).resolves.toBe(7);
  });

  test("always returns a promise", async () => {
    const double = rateLimit((n: number) => n * 2, { limit: 1, interval: 100 });

    const result = double(21);

    expect(result).toBeInstanceOf(Promise);
    await expect(result).resolves.toBe(42);
  });

  test("queues calls over the limit until the window has room", async () => {
    const { fn, starts } = tracked();
    const limited = rateLimit(fn, { limit: 2, interval: 1000 });

    limited(1);
    limited(2);
    limited(3);
    limited(4);
    limited(5);

    expect(fn).toHaveBeenCalledTimes(2);
    expect(limited.queued).toBe(3);

    await jest.advanceTimersByTimeAsync(999);
    expect(fn).toHaveBeenCalledTimes(2);

    await jest.advanceTimersByTimeAsync(1);
    expect(fn).toHaveBeenCalledTimes(4);
    expect(limited.queued).toBe(1);

    await jest.advanceTimersByTimeAsync(1000);
    expect(fn).toHaveBeenCalledTimes(5);
    expect(limited.queued).toBe(0);
    expect(starts).toEqual([0, 0, 1000, 1000, 2000]);
  });

  test("queued calls run in the order they were made and resolve with their own result", async () => {
    const limited = rateLimit((n: number) => `call ${n}`, { limit: 1, interval: 500 });

    const results = Promise.all([limited(1), limited(2), limited(3)]);
    await jest.advanceTimersByTimeAsync(1000);

    await expect(results).resolves.toEqual(["call 1", "call 2", "call 3"]);
  });

  test("uses a sliding window, not fixed buckets", async () => {
    const { fn, starts } = tracked();
    const limited = rateLimit(fn, { limit: 2, interval: 1000 });

    limited(1); // starts at 0
    await jest.advanceTimersByTimeAsync(600);
    limited(2); // starts at 600
    limited(3); // must wait until 1000, when the call from 0 leaves the window
    limited(4); // must wait until 1600, when the call from 600 leaves the window

    await jest.advanceTimersByTimeAsync(399);
    expect(starts).toEqual([0, 600]);

    await jest.advanceTimersByTimeAsync(1);
    expect(starts).toEqual([0, 600, 1000]);

    await jest.advanceTimersByTimeAsync(599);
    expect(starts).toEqual([0, 600, 1000]);

    await jest.advanceTimersByTimeAsync(1);
    expect(starts).toEqual([0, 600, 1000, 1600]);
  });

  test("a call made after a quiet period starts right away", async () => {
    const { fn } = tracked();
    const limited = rateLimit(fn, { limit: 1, interval: 1000 });

    limited(1);
    await jest.advanceTimersByTimeAsync(5000);
    limited(2);

    expect(fn).toHaveBeenCalledTimes(2);
  });

  test("counts starts, not finishes: slow calls do not hold the window", async () => {
    const { fn, starts } = tracked(() => new Promise<void>(() => {}));
    const limited = rateLimit(fn, { limit: 1, interval: 100 });

    limited(1);
    limited(2);
    limited(3);
    await jest.advanceTimersByTimeAsync(200);

    expect(starts).toEqual([0, 100, 200]);
  });

  test("passes rejections and sync throws through as rejected promises", async () => {
    const limited = rateLimit(
      (n: number) => {
        if (n === 1) throw new Error("sync boom");
        return Promise.reject(new Error("async boom"));
      },
      { limit: 1, interval: 100 },
    );

    let first!: Promise<unknown>;
    expect(() => {
      first = limited(1);
    }).not.toThrow();
    const second = limited(2);
    second.catch(() => {});

    await expect(first).rejects.toThrow("sync boom");
    await jest.advanceTimersByTimeAsync(100);
    await expect(second).rejects.toThrow("async boom");
  });

  test("a failed call still uses up its slot in the window", async () => {
    const { fn, starts } = tracked((n) => {
      if (n === 1) throw new Error("boom");
      return n;
    });
    const limited = rateLimit(fn, { limit: 1, interval: 100 });

    limited(1).catch(() => {});
    limited(2);
    expect(starts).toEqual([0]);

    await jest.advanceTimersByTimeAsync(100);
    expect(starts).toEqual([0, 100]);
  });

  test("each limited function has its own window", () => {
    const a = tracked();
    const b = tracked();
    const limitedA = rateLimit(a.fn, { limit: 1, interval: 1000 });
    const limitedB = rateLimit(b.fn, { limit: 1, interval: 1000 });

    limitedA(1);
    limitedB(1);
    limitedA(2);

    expect(a.fn).toHaveBeenCalledTimes(1);
    expect(b.fn).toHaveBeenCalledTimes(1);
    expect(limitedA.queued).toBe(1);
    expect(limitedB.queued).toBe(0);
  });
});
```


