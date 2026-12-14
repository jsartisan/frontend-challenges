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
