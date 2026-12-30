<!--info-header-start--><h1>Merge Async Iterables <img src="https://img.shields.io/badge/-hard-de3d37" alt="hard"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/> <img src="https://img.shields.io/badge/-%23iterators-999" alt="#iterators"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/736-merge-async-iterables" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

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


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,736,typescript&title=736%20-%20Merge%20Async%20Iterables%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A736+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->