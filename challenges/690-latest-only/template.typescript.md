```ts index.ts 
export type LatestOnly<Args extends unknown[], T> = ((...args: Args) => Promise<T>) & {
  cancel(): void;
};

export function latestOnly<Args extends unknown[], T>(
  fn: (signal: AbortSignal, ...args: Args) => T | Promise<T>,
): LatestOnly<Args, T> {}
```

```ts index.test.ts 
import { latestOnly } from "./index";

// A promise you can settle from the outside, so each test controls when a call finishes.
function deferred<T = void>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

// Lets every queued microtask and promise callback run.
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("latestOnly", () => {
  test("resolves with the result of a single call", async () => {
    const search = latestOnly(async (_signal: AbortSignal, query: string) => `results for ${query}`);

    await expect(search("shoes")).resolves.toBe("results for shoes");
  });

  test("calls fn right away with a fresh AbortSignal and the arguments", () => {
    const fn = jest.fn((_signal: AbortSignal, a: number, b: number) => a + b);
    const add = latestOnly(fn);

    add(2, 3);

    expect(fn).toHaveBeenCalledTimes(1);
    const [signal, a, b] = fn.mock.calls[0];
    expect(signal).toBeInstanceOf(AbortSignal);
    expect(signal.aborted).toBe(false);
    expect([a, b]).toEqual([2, 3]);
  });

  test("always returns a promise, even when fn returns a plain value", async () => {
    const double = latestOnly((_signal: AbortSignal, n: number) => n * 2);

    const result = double(21);

    expect(result).toBeInstanceOf(Promise);
    await expect(result).resolves.toBe(42);
  });

  test("a newer call aborts the previous call's signal", () => {
    const signals: AbortSignal[] = [];
    const search = latestOnly((signal: AbortSignal) => {
      signals.push(signal);
      return new Promise(() => {});
    });

    search().catch(() => {}); // superseded below, so it rejects
    search();

    expect(signals[0].aborted).toBe(true);
    expect(signals[1].aborted).toBe(false);
  });

  test("a superseded call rejects with an AbortError, which is also the abort reason", async () => {
    const signals: AbortSignal[] = [];
    const search = latestOnly((signal: AbortSignal) => {
      signals.push(signal);
      return new Promise(() => {});
    });

    const first = search();
    search();

    const error = (await first.catch((e: Error) => e)) as Error;
    expect(error.name).toBe("AbortError");
    expect(signals[0].reason).toBe(error);
  });

  test("a superseded call rejects even if fn ignores the signal and resolves later", async () => {
    const slow = deferred<string>();
    const fast = deferred<string>();
    const pending = [slow, fast];
    const search = latestOnly(() => pending.shift()!.promise);

    const first = search();
    const second = search();

    // The old request comes back after the new one was started: its answer is stale.
    slow.resolve("stale");
    fast.resolve("fresh");

    await expect(first).rejects.toMatchObject({ name: "AbortError" });
    await expect(second).resolves.toBe("fresh");
  });

  test("the latest call wins no matter which request finishes first", async () => {
    const gates: Record<string, ReturnType<typeof deferred<string>>> = {};
    const search = latestOnly((_signal: AbortSignal, query: string) => {
      gates[query] = deferred<string>();
      return gates[query].promise;
    });

    const results = ["s", "sh", "sho"].map((q) => search(q).catch((e: Error) => e.name));

    gates.sho.resolve("sho!");
    gates.s.resolve("s!");
    gates.sh.resolve("sh!");

    await expect(Promise.all(results)).resolves.toEqual(["AbortError", "AbortError", "sho!"]);
  });

  test("the latest call passes through fn's rejection unchanged", async () => {
    const error = new Error("server down");
    const search = latestOnly(async () => {
      throw error;
    });

    await expect(search()).rejects.toBe(error);
  });

  test("a superseded call ignores a later rejection from fn", async () => {
    const old = deferred<string>();
    const pending = [old.promise, Promise.resolve("new")];
    const search = latestOnly(() => pending.shift()!);

    const first = search();
    const second = search();
    old.reject(new Error("network error"));

    await expect(first).rejects.toMatchObject({ name: "AbortError" });
    await expect(second).resolves.toBe("new");
  });

  test("a call that already settled is not aborted by the next call", async () => {
    const signals: AbortSignal[] = [];
    const search = latestOnly((signal: AbortSignal, query: string) => {
      signals.push(signal);
      return Promise.resolve(query);
    });

    await expect(search("a")).resolves.toBe("a");
    await expect(search("b")).resolves.toBe("b");

    expect(signals[0].aborted).toBe(false);
  });

  test("a sync throw becomes a rejected promise", async () => {
    const error = new Error("bad query");
    const search = latestOnly(() => {
      throw error;
    });

    let result: Promise<unknown> | undefined;
    expect(() => {
      result = search();
    }).not.toThrow();
    await expect(result).rejects.toBe(error);
  });

  test("cancel aborts the pending call and rejects it with an AbortError", async () => {
    let seen: AbortSignal | undefined;
    const search = latestOnly((signal: AbortSignal) => {
      seen = signal;
      return new Promise(() => {});
    });

    const pending = search();
    search.cancel();

    const error = (await pending.catch((e: Error) => e)) as Error;
    expect(error.name).toBe("AbortError");
    expect(seen!.aborted).toBe(true);
    expect(seen!.reason).toBe(error);
  });

  test("cancel does nothing when no call is pending", async () => {
    let seen: AbortSignal | undefined;
    const search = latestOnly((signal: AbortSignal) => {
      seen = signal;
      return "done";
    });

    await expect(search()).resolves.toBe("done");
    expect(() => search.cancel()).not.toThrow();
    expect(seen!.aborted).toBe(false);
  });

  test("calls keep working after cancel", async () => {
    const search = latestOnly(async (_signal: AbortSignal, q: string) => q.toUpperCase());

    const cancelled = search("a");
    search.cancel();
    const next = search("b");

    await expect(cancelled).rejects.toMatchObject({ name: "AbortError" });
    await expect(next).resolves.toBe("B");
  });

  test("each wrapped function tracks its own latest call", async () => {
    const slow = deferred<string>();
    const users = latestOnly(() => slow.promise);
    const posts = latestOnly(async () => "posts");

    const pendingUser = users();
    await expect(posts()).resolves.toBe("posts");

    await flush();
    slow.resolve("user");
    await expect(pendingUser).resolves.toBe("user");
  });
});
```


