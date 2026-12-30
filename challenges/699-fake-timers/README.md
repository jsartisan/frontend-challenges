<!--info-header-start--><h1>Fake Timers <img src="https://img.shields.io/badge/-hard-de3d37" alt="hard"/> <img src="https://img.shields.io/badge/-%23typescript-999" alt="#typescript"/> <img src="https://img.shields.io/badge/-%23browser--api-999" alt="#browser-api"/> <img src="https://img.shields.io/badge/-%23timers-999" alt="#timers"/> <img src="https://img.shields.io/badge/-%23testing-999" alt="#testing"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/699-fake-timers" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Tests that wait on real timers are slow and flaky. Test runners get around this with **fake timers**: they swap `setTimeout`, `setInterval` and `Date.now` for versions that only move when the test says so. Build your own: a `FakeClock` class.

```ts
const clock = new FakeClock();
clock.install();

const log: string[] = [];
setTimeout(() => log.push("toast hidden"), 3_000);
const id = setInterval(() => log.push(`poll at ${Date.now()}`), 1_000);

clock.tick(2_500);
// log: ["poll at 1000", "poll at 2000"]

clock.tick(500);
// log: [..., "toast hidden", "poll at 3000"]   (both due at 3000: the timeout was scheduled first)

clearInterval(id);
clock.uninstall(); // the real timers are back
```

**API**

- `new FakeClock(start = 0)` creates a clock whose time starts at `start` (in ms).
- `now` is the clock's current time. `pending` is how many timers are still scheduled.
- `install()` replaces `globalThis.setTimeout`, `clearTimeout`, `setInterval`, `clearInterval` and `Date.now` with fakes that use this clock. Calling it while already installed throws an `Error`.
- `uninstall()` puts back the exact functions that were there before `install()`.
- `tick(ms)` moves time forward by `ms` and runs every timer that comes due on the way.
- `runAll()` keeps running the next timer (moving time to it) until none are left, and returns how many callbacks it ran. If it has run more than 1000, it throws an `Error`, so an endless interval can't hang the test.

**Timer rules**

- `setTimeout(callback, delay?, ...args)` and `setInterval(callback, delay?, ...args)` return a unique id and call `callback(...args)` later. A missing, negative or non-number delay counts as `0`. An interval delay below `1` counts as `1`.
- Timers run in order of due time. Timers due at the same time run in the order they were scheduled.
- While a callback runs, `Date.now()` returns that callback's due time. After `tick(ms)` returns, it returns the old time plus `ms`.
- A timer scheduled from inside a callback also runs in the same `tick` if it comes due before the tick ends.
- `clearTimeout` and `clearInterval` both cancel any timer by id, also from inside another callback.

**Follow-up:** Jest and Sinon also fake `queueMicrotask`, `requestAnimationFrame` and `performance.now`. Which of these would be hard to fake with the same approach, and why?


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,699,typescript&title=699%20-%20Fake%20Timers%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A699+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->