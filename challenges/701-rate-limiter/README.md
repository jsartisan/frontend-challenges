<!--info-header-start--><h1>Rate Limiter <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/> <img src="https://img.shields.io/badge/-%23timers-999" alt="#timers"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/701-rate-limiter" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Many APIs only let you make a fixed number of requests in a time window, for example 2 requests per second. Go over it and you get `429 Too Many Requests`. Throttle and debounce are no help here, because they drop calls, and every one of these requests still has to happen. What you want is a wrapper that lets calls through while there is room and holds the rest in a queue until the window frees up.

Write `rateLimit(fn, { limit, interval })`. It returns a function that takes the same arguments as `fn` and returns a promise of its result. No more than `limit` calls of `fn` may start in any `interval` milliseconds.

```ts
const getUser = rateLimit((id: number) => fetch(`/api/users/${id}`), {
  limit: 2,
  interval: 1000,
});

getUser(1); // starts at 0ms
getUser(2); // starts at 0ms
getUser(3); // waits, starts at 1000ms
getUser(4); // waits, starts at 1000ms
getUser(5); // waits, starts at 2000ms

getUser.queued; // 3, the calls still waiting to start
```

The window slides. It is not a fixed bucket that resets every `interval`. A call can start only when fewer than `limit` calls started in the last `interval` milliseconds:

```ts
const limited = rateLimit(work, { limit: 2, interval: 1000 });

limited(); // starts at 0ms
// ...600ms later
limited(); // starts at 600ms
limited(); // starts at 1000ms, when the call from 0ms leaves the window
limited(); // starts at 1600ms, when the call from 600ms leaves the window
```

**Requirements**

- Throw a `RangeError` right away if `limit` is not a positive integer, or `interval` is not a positive finite number.
- If there is room in the window, call `fn` synchronously inside the wrapped call, with the caller's arguments.
- Otherwise queue the call. Queued calls start in the order they were made, each one as soon as the window has room, and no earlier.
- The wrapped function always returns a promise that settles with whatever `fn` returns, resolves or rejects. If `fn` throws synchronously, return a rejected promise instead of throwing.
- Only start times count. A call that is still running, or one that failed, does not change when the next one may start.
- `queued` is a read-only property with the number of calls waiting to start.
- Each rate-limited function has its own window and queue.
- Use `Date.now()` and `setTimeout` for timing. Don't poll with `setInterval`.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,701,typescript&title=701%20-%20Rate%20Limiter%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A701+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->