<!--info-header-start--><h1>Batch Requests <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/> <img src="https://img.shields.io/badge/-%23batching-999" alt="#batching"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/653-batch-requests" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Picture a comment list where every comment renders an avatar, and every avatar asks for its author with `getUser(id)`. Fifty comments means fifty requests, even though the server has an endpoint that takes many ids at once. Batching fixes this: let each component ask for one user, but quietly collect all the ids asked for in the same tick and send them in a single request.

Write `createBatcher(batchFn, options?)`. It takes a function that loads many keys at once and returns a `load(key)` function that loads one key:

```ts
const getUsers = (ids: number[]) => fetch(`/users?ids=${ids}`).then((r) => r.json());
const loadUser = createBatcher(getUsers);

const [ada, alan] = await Promise.all([loadUser(1), loadUser(2)]);
// getUsers was called once, with [1, 2]
```

Rules:

- `load(key)` returns a promise right away. It must not call `batchFn` synchronously.
- Every `load` call made during the same synchronous run of code joins one batch. Schedule the batch to be sent in a microtask (for example with `queueMicrotask`) when the first key is queued. A `load` call made after an `await` belongs to the next batch.
- `batchFn` receives the keys in the order they were first asked for and resolves with an array of results of the same length, where `results[i]` belongs to `keys[i]`.
- If the same key is asked for more than once in one batch, send it only once. Every caller for that key gets the same result.
- If `results[i]` is an `Error`, only the callers for `keys[i]` reject with that error. The rest still resolve.
- If `batchFn` rejects or throws, every caller in that batch rejects with that error.
- If `batchFn` resolves with something that is not an array of the right length, every caller in that batch rejects with an `Error`.
- `options.maxBatchSize` limits how many keys go into one `batchFn` call. When a batch is bigger, split it into chunks in order and send all chunks at once, without waiting for the previous one. A failed chunk only affects its own callers.
- Results are not cached. Asking for a key again in a later batch calls `batchFn` again.
- Each batcher created by `createBatcher` keeps its own queue.

```ts
const loadSquare = createBatcher(async (nums: number[]) => nums.map((n) => n * n), {
  maxBatchSize: 2,
});

loadSquare(2); // 4
loadSquare(3); // 9
loadSquare(2); // 4, shares the result of the first call
loadSquare(5); // 25
// batchFn calls: [2, 3] and [5]
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,653,typescript&title=653%20-%20Batch%20Requests%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A653+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->