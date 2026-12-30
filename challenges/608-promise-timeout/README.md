<!--info-header-start--><h1>Promise Timeout <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/> <img src="https://img.shields.io/badge/-%23abortcontroller-999" alt="#abortcontroller"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/608-promise-timeout" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

A request that never answers is worse than one that fails: the spinner keeps spinning and the user has no idea what is going on. Most of the time you want to give an async task a time budget and stop waiting once it runs out.

Write a function `withTimeout(task, ms)` that returns a promise which settles with whatever `task` settles with, unless `ms` milliseconds pass first. In that case it rejects with a `TimeoutError`.

```ts
const profile = await withTimeout(fetchProfile(7), 2000);
// resolves with the profile if it arrives within 2 seconds,
// otherwise rejects with TimeoutError("Timed out after 2000ms")
```

Giving up on a promise doesn't stop the work behind it, so `task` can also be a function. In that case `withTimeout` calls it with an `AbortSignal` and aborts that signal when time runs out, so the task can cancel itself:

```ts
const res = await withTimeout((signal) => fetch("/api/search?q=shoes", { signal }), 3000);
// after 3 seconds the fetch is actually cancelled, not just ignored
```

**Requirements**

- `task` is either a promise or a function `(signal: AbortSignal) => Promise<T>`.
- If the task resolves or rejects before the deadline, pass its value or its error through unchanged.
- If the deadline is hit first, reject with an instance of the exported `TimeoutError` class. It must extend `Error`, have `name` set to `"TimeoutError"` and the message `` `Timed out after ${ms}ms` ``.
- When the deadline is hit and `task` was a function, abort its signal, using the `TimeoutError` as the abort reason. Never abort it when the task finished in time.
- Once the result is decided, a later outcome of the task is ignored.
- Don't leave timers behind: clear the timer as soon as the task settles.
- If the function throws synchronously, return a rejected promise instead of throwing.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,608,typescript&title=608%20-%20Promise%20Timeout%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A608+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->