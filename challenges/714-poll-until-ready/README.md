<!--info-header-start--><h1>Poll Until Ready <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/> <img src="https://img.shields.io/badge/-%23timers-999" alt="#timers"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/714-poll-until-ready" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Lots of backend work doesn't finish inside one request. You upload a video, get back a job id, and then keep asking `GET /jobs/:id` until the status says `"done"`. A plain `setInterval` is the wrong tool for this: a slow response overlaps the next request, nothing stops the loop when it should give up, and nothing stops it when the user navigates away. Write a `poll` helper that does it properly.

```ts
const job = await poll(
  () => fetch(`/api/jobs/${id}`).then((r) => r.json()),
  {
    until: (job) => job.status === "done",
    interval: 2000,
    timeout: 60_000,
  },
);
// asks right away, then 2s after each answer, until status is "done"
// rejects with PollTimeoutError if it is still not done after a minute
```

`interval` can also be a function, so you can back off when the job is slow:

```ts
poll(checkJob, {
  until: (job) => job.status === "done",
  interval: (attempt) => Math.min(1000 * 2 ** (attempt - 1), 30_000),
  signal: controller.signal, // controller.abort() stops polling
});
// waits 1s, 2s, 4s, 8s ... (at most 30s) between attempts
```

**API**

`poll(task, { until, interval, timeout?, signal? })` returns a promise.

- `task(attempt)` does one check. `attempt` starts at 1 and goes up by one each time. It may return a value or a promise.
- `until(value)` decides if a value is the one you were waiting for.
- `interval` is the delay in milliseconds between attempts, or a function `(attempt) => ms` that gets the number of the attempt that just finished.
- `timeout` is the total time budget in milliseconds, counted from the moment `poll` is called. Without it, polling goes on until it succeeds, fails or is aborted.
- `signal` is an `AbortSignal` that cancels polling.

**Requirements**

- Call `task(1)` synchronously inside `poll`.
- When an attempt resolves with a value that passes `until`, resolve with that value and stop.
- Otherwise wait `interval` ms after that attempt settles, then start the next one. Attempts never overlap.
- If `task` rejects or throws, or `until` throws, reject with that error and stop. `poll` itself never throws: return a rejected promise instead.
- When `timeout` runs out first, reject with an instance of the exported `PollTimeoutError` class, even if an attempt is still running. It must extend `Error`, have `name` set to `"PollTimeoutError"` and the message `` `Polling timed out after ${timeout}ms` ``.
- When `signal` aborts, reject with `signal.reason`. If it is already aborted, reject without calling `task` at all.
- Once the promise settles, start no more attempts and ignore the result of any attempt still running.
- Clean up when it settles: clear every timer and remove the abort listener.
- Each `poll` call is independent.

**Follow-up:** How would you pass the `signal` down to `task` so that an attempt still in flight gets cancelled too, and not just ignored?


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,714,typescript&title=714%20-%20Poll%20Until%20Ready%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A714+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->