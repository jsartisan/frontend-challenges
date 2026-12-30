<!--info-header-start--><h1>Observable <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23typescript-999" alt="#typescript"/> <img src="https://img.shields.io/badge/-%23browser--api-999" alt="#browser-api"/> <img src="https://img.shields.io/badge/-%23events-999" alt="#events"/> <img src="https://img.shields.io/badge/-%23observable-999" alt="#observable"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/712-observable" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

An **Observable** is a lazy push stream: nothing happens until someone subscribes, and then the producer pushes values to that subscriber over time until it finishes, fails, or the subscriber leaves. RxJS is built on it, and browsers are starting to ship a native version for events. Build a small one, plus a `fromEvent` helper that turns DOM events into a stream.

```ts
const countdown = new Observable<number>((observer) => {
  let n = 3;
  const id = setInterval(() => {
    observer.next(n--);
    if (n === 0) observer.complete();
  }, 1_000);
  return () => clearInterval(id); // teardown
});

const sub = countdown.subscribe({
  next: (n) => console.log(n),
  complete: () => console.log("liftoff"),
});
// 3, 2, 1, "liftoff" (one per second), then the interval is cleared

const clicks = fromEvent(button, "click").subscribe((e) => console.log(e.type));
clicks.unsubscribe(); // the click listener is removed
```

**API**

- `new Observable(producer)` stores `producer` but does not call it.
- `subscribe(observer?)` calls `producer(observer)` and returns a `Subscription`. The argument can be an object with any of `next`, `error` and `complete`, a plain function (used as `next`), or nothing at all. Handlers that are missing are skipped.
- `producer` may return a teardown function that releases whatever it set up (timers, listeners, sockets).
- A `Subscription` has `unsubscribe()` and a read-only `closed` flag.
- `fromEvent(target, type)` returns an Observable that adds a listener for `type` on `target` for each subscriber and emits every event it receives. The listener is removed when that subscription ends.

**Rules**

- The producer runs once per `subscribe` call, so two subscribers get two independent runs.
- After `error` or `complete`, the subscription is closed: any later `next`, `error` or `complete` from the producer is ignored.
- If the producer throws while it is starting, the error goes to the observer's `error` handler, and `subscribe` does not throw.
- The teardown runs exactly once, when the subscription closes for any reason: `unsubscribe()`, `complete` or `error` (after the handler is called). Calling `unsubscribe()` again does nothing.
- If the producer completes or errors before it returns its teardown, run the teardown as soon as `producer` returns.

**Follow-up:** How would you add `map` and `filter` operators that return new Observables without subscribing to the source until someone subscribes to them?


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,712,typescript&title=712%20-%20Observable%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A712+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->