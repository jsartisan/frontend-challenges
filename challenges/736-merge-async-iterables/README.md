Async iterables are a handy way to model streams: chat messages from a socket, rows from a paginated API, progress events from an upload. Sometimes you have several of them and want to read them as one stream, taking each value as soon as any source produces it.

Write `mergeAsync(...sources)`. It takes any number of async iterables and returns a single async iterator that yields their values in the order they arrive.

```ts
async function* ticker(label: string, ms: number, count: number) {
  for (let i = 1; i <= count; i++) {
    await new Promise((r) => setTimeout(r, ms));
    yield `${label}${i}`;
  }
}

for await (const value of mergeAsync(ticker("fast", 10, 3), ticker("slow", 25, 2))) {
  console.log(value);
}
// fast1, fast2, slow1, fast3, slow2
```

Requirements:

- Values come out in arrival order across sources. Values from the same source keep their own order.
- Be lazy: don't touch any source until the first `next()` call.
- Never ask a source for its next value until the consumer has taken its previous one. A fast source must not be drained into memory while the consumer is busy; at most one value per source waits inside the merge.
- The merged iterator is done once every source is done. With no sources it is done right away.
- If a source throws, first yield the values that already arrived, then reject with that error. At that moment call `return()` on every source that hasn't finished yet, and ignore anything that arrives afterwards. Later `next()` calls resolve with `{ done: true }`.
- If the consumer stops early (calls `return()`, for example by `break`ing out of a `for await` loop), call `return()` on every source that hasn't finished, and resolve with `{ value: undefined, done: true }`.
- `[Symbol.asyncIterator]()` returns the iterator itself, so the result works in `for await`.

You can assume the consumer waits for each `next()` to settle before calling it again.
