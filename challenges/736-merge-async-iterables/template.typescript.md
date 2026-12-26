```ts index.ts 
export function mergeAsync<T>(
  ...sources: AsyncIterable<T>[]
): AsyncIterableIterator<T> {}
```

```ts index.test.ts 
import { mergeAsync } from "./index";

// A source you drive by hand. Every call to next() waits until you
// push a value, end the source or make it fail.
function controlled<T>() {
  const pending: Array<{
    resolve: (r: IteratorResult<T>) => void;
    reject: (e: unknown) => void;
  }> = [];
  const state = { nextCalls: 0, returnCalls: 0 };
  const take = () => {
    const p = pending.shift();
    if (!p) throw new Error("No next() call is waiting on this source");
    return p;
  };
  const iterator: AsyncIterator<T> = {
    next() {
      state.nextCalls++;
      return new Promise((resolve, reject) => pending.push({ resolve, reject }));
    },
    return() {
      state.returnCalls++;
      return Promise.resolve({ value: undefined, done: true });
    },
  };
  return {
    iterable: { [Symbol.asyncIterator]: () => iterator } as AsyncIterable<T>,
    state,
    push: (value: T) => take().resolve({ value, done: false }),
    end: () => take().resolve({ value: undefined, done: true }),
    fail: (error: unknown) => take().reject(error),
  };
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

async function* timed<T>(items: Array<[number, T]>) {
  for (const [ms, value] of items) {
    await new Promise((resolve) => setTimeout(resolve, ms));
    yield value;
  }
}

describe("mergeAsync", () => {
  test("yields values in the order they arrive, across sources", async () => {
    const a = controlled<string>();
    const b = controlled<string>();
    const merged = mergeAsync(a.iterable, b.iterable);

    const first = merged.next();
    await flush();
    b.push("b1");
    expect(await first).toEqual({ value: "b1", done: false });

    const second = merged.next();
    await flush();
    a.push("a1");
    expect(await second).toEqual({ value: "a1", done: false });
  });

  test("keeps the order of values from the same source", async () => {
    const merged = mergeAsync<number | string>(
      timed([[5, 1], [5, 2], [5, 3]]),
      timed([[1, "x"], [30, "y"]]),
    );
    const out: unknown[] = [];
    for await (const value of merged) out.push(value);

    expect(out).toEqual(["x", 1, 2, 3, "y"]);
  });

  test("interleaves real async generators by timing", async () => {
    const merged = mergeAsync(
      timed([[10, "a1"], [30, "a2"]]),
      timed([[25, "b1"], [30, "b2"]]),
    );
    const out: string[] = [];
    for await (const value of merged) out.push(value);

    expect(out).toEqual(["a1", "b1", "a2", "b2"]);
  });

  test("finishes only after every source is done", async () => {
    const a = controlled<number>();
    const b = controlled<number>();
    const merged = mergeAsync(a.iterable, b.iterable);

    const result = merged.next();
    await flush();
    a.end();
    await flush();
    let settled = false;
    result.then(() => (settled = true));
    await flush();
    expect(settled).toBe(false);

    b.push(7);
    expect(await result).toEqual({ value: 7, done: false });

    const last = merged.next();
    await flush();
    b.end();
    expect(await last).toEqual({ value: undefined, done: true });
    expect(await merged.next()).toEqual({ value: undefined, done: true });
  });

  test("finishes right away with no sources", async () => {
    const merged = mergeAsync();
    expect(await merged.next()).toEqual({ value: undefined, done: true });
  });

  test("does not touch any source before the first next() call", async () => {
    const a = controlled<number>();
    mergeAsync(a.iterable);
    await flush();
    expect(a.state.nextCalls).toBe(0);
  });

  test("never asks a source for more until its last value is taken", async () => {
    const a = controlled<string>();
    const b = controlled<string>();
    const merged = mergeAsync(a.iterable, b.iterable);

    const first = merged.next();
    await flush();
    expect(a.state.nextCalls).toBe(1);
    expect(b.state.nextCalls).toBe(1);

    a.push("a1");
    expect((await first).value).toBe("a1");

    // b produces a value while nobody is asking: it waits in the merge.
    await flush();
    b.push("b1");
    await flush();
    expect(b.state.nextCalls).toBe(1);

    expect((await merged.next()).value).toBe("b1");
    await flush();
    expect(b.state.nextCalls).toBe(2);
  });

  test("returns the object itself from Symbol.asyncIterator", () => {
    const merged = mergeAsync();
    expect(merged[Symbol.asyncIterator]()).toBe(merged);
  });

  test("rejects with a source's error and closes the other sources", async () => {
    const a = controlled<number>();
    const b = controlled<number>();
    const c = controlled<number>();
    const merged = mergeAsync(a.iterable, b.iterable, c.iterable);

    const first = merged.next();
    await flush();
    c.end();
    await flush();
    const error = new Error("network down");
    a.fail(error);

    await expect(first).rejects.toBe(error);
    expect(b.state.returnCalls).toBe(1);
    expect(a.state.returnCalls).toBe(0);
    expect(c.state.returnCalls).toBe(0);
    expect(await merged.next()).toEqual({ value: undefined, done: true });
  });

  test("yields values that arrived before an error, then rejects", async () => {
    const a = controlled<string>();
    const b = controlled<string>();
    const merged = mergeAsync(a.iterable, b.iterable);

    const first = merged.next();
    await flush();
    a.push("a1");
    expect((await first).value).toBe("a1");

    await flush();
    b.push("b1");
    await flush();
    a.fail(new Error("boom"));
    await flush();

    expect(await merged.next()).toEqual({ value: "b1", done: false });
    await expect(merged.next()).rejects.toThrow("boom");
  });

  test("ignores values that arrive after the merge has failed", async () => {
    const a = controlled<string>();
    const b = controlled<string>();
    const merged = mergeAsync(a.iterable, b.iterable);

    const first = merged.next();
    await flush();
    a.fail(new Error("boom"));
    await expect(first).rejects.toThrow("boom");

    b.push("late");
    await flush();
    expect(await merged.next()).toEqual({ value: undefined, done: true });
  });

  test("closes every unfinished source when the consumer stops early", async () => {
    const a = controlled<number>();
    const b = controlled<number>();
    const c = controlled<number>();
    const merged = mergeAsync(a.iterable, b.iterable, c.iterable);

    const first = merged.next();
    await flush();
    b.end();
    await flush();
    a.push(1);
    expect((await first).value).toBe(1);

    expect(await merged.return!()).toEqual({ value: undefined, done: true });
    expect(a.state.returnCalls).toBe(1);
    expect(b.state.returnCalls).toBe(0);
    expect(c.state.returnCalls).toBe(1);
    expect(await merged.next()).toEqual({ value: undefined, done: true });
  });

  test("closes the sources when a for await loop breaks", async () => {
    let cleanedUp = 0;
    async function* endless(label: string) {
      try {
        for (let i = 0; ; i++) {
          await new Promise((resolve) => setTimeout(resolve, 2));
          yield `${label}${i}`;
        }
      } finally {
        cleanedUp++;
      }
    }

    const out: string[] = [];
    for await (const value of mergeAsync(endless("a"), endless("b"))) {
      out.push(value);
      if (out.length === 3) break;
    }

    expect(out).toHaveLength(3);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(cleanedUp).toBe(2);
  });
});
```


