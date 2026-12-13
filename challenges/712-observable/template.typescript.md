```ts index.ts 
export type Observer<T> = {
  next: (value: T) => void;
  error: (err: unknown) => void;
  complete: () => void;
};

export type Teardown = () => void;

export type Subscription = {
  readonly closed: boolean;
  unsubscribe(): void;
};

export class Observable<T> {
  constructor(producer: (observer: Observer<T>) => Teardown | void) {}

  subscribe(observer?: Partial<Observer<T>> | ((value: T) => void)): Subscription {}
}

export function fromEvent<E extends Event = Event>(
  target: EventTarget,
  type: string,
): Observable<E> {}
```

```ts index.test.ts 
import { Observable, fromEvent } from "./index";

describe("Observable", () => {
  test("does nothing until someone subscribes", () => {
    const producer = jest.fn();
    new Observable(producer);
    expect(producer).not.toHaveBeenCalled();
  });

  test("delivers values and completion to an observer object", () => {
    const log: string[] = [];
    new Observable<number>((observer) => {
      observer.next(1);
      observer.next(2);
      observer.complete();
    }).subscribe({
      next: (v) => log.push(`next ${v}`),
      complete: () => log.push("complete"),
    });
    expect(log).toEqual(["next 1", "next 2", "complete"]);
  });

  test("accepts a plain function as the next handler", () => {
    const values: number[] = [];
    new Observable<number>((observer) => {
      observer.next(7);
      observer.next(8);
    }).subscribe((v) => values.push(v));
    expect(values).toEqual([7, 8]);
  });

  test("runs the producer again for every subscriber", () => {
    let calls = 0;
    const numbers = new Observable<number>((observer) => {
      calls++;
      observer.next(calls);
    });
    const a: number[] = [];
    const b: number[] = [];
    numbers.subscribe((v) => a.push(v));
    numbers.subscribe((v) => b.push(v));
    expect(a).toEqual([1]);
    expect(b).toEqual([2]);
  });

  test("ignores everything sent after complete", () => {
    const next = jest.fn();
    const error = jest.fn();
    const complete = jest.fn();
    new Observable<number>((observer) => {
      observer.next(1);
      observer.complete();
      observer.next(2);
      observer.error(new Error("late"));
      observer.complete();
    }).subscribe({ next, error, complete });
    expect(next.mock.calls).toEqual([[1]]);
    expect(error).not.toHaveBeenCalled();
    expect(complete).toHaveBeenCalledTimes(1);
  });

  test("ignores everything sent after error", () => {
    const next = jest.fn();
    const error = jest.fn();
    const complete = jest.fn();
    const boom = new Error("boom");
    new Observable<number>((observer) => {
      observer.error(boom);
      observer.next(1);
      observer.complete();
    }).subscribe({ next, error, complete });
    expect(error).toHaveBeenCalledWith(boom);
    expect(next).not.toHaveBeenCalled();
    expect(complete).not.toHaveBeenCalled();
  });

  test("turns a throw inside the producer into an error notification", () => {
    const boom = new Error("broken producer");
    const error = jest.fn();
    expect(() =>
      new Observable(() => {
        throw boom;
      }).subscribe({ error }),
    ).not.toThrow();
    expect(error).toHaveBeenCalledWith(boom);
  });

  test("works with no observer and with missing handlers", () => {
    const source = new Observable<number>((observer) => {
      observer.next(1);
      observer.error(new Error("nobody listens"));
    });
    expect(() => source.subscribe()).not.toThrow();
    expect(() => source.subscribe({ complete: () => {} })).not.toThrow();
  });

  describe("subscriptions and teardown", () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    const ticker = (teardown: jest.Mock) =>
      new Observable<number>((observer) => {
        let n = 0;
        const id = setInterval(() => observer.next(++n), 100);
        return () => {
          clearInterval(id);
          teardown();
        };
      });

    test("unsubscribe stops values and runs the teardown once", () => {
      const teardown = jest.fn();
      const values: number[] = [];
      const sub = ticker(teardown).subscribe((v) => values.push(v));
      jest.advanceTimersByTime(250);
      expect(values).toEqual([1, 2]);
      expect(sub.closed).toBe(false);

      sub.unsubscribe();
      sub.unsubscribe();
      jest.advanceTimersByTime(500);
      expect(values).toEqual([1, 2]);
      expect(teardown).toHaveBeenCalledTimes(1);
      expect(sub.closed).toBe(true);
    });

    test("each subscription has its own teardown", () => {
      const teardown = jest.fn();
      const source = ticker(teardown);
      const a: number[] = [];
      const b: number[] = [];
      const subA = source.subscribe((v) => a.push(v));
      source.subscribe((v) => b.push(v));
      jest.advanceTimersByTime(100);
      subA.unsubscribe();
      jest.advanceTimersByTime(200);
      expect(a).toEqual([1]);
      expect(b).toEqual([1, 2, 3]);
      expect(teardown).toHaveBeenCalledTimes(1);
    });

    test("complete runs the teardown and closes the subscription", () => {
      const teardown = jest.fn();
      const complete = jest.fn();
      const sub = new Observable<number>((observer) => {
        const id = setTimeout(() => observer.complete(), 100);
        return () => {
          clearTimeout(id);
          teardown();
        };
      }).subscribe({ complete });
      expect(teardown).not.toHaveBeenCalled();
      jest.advanceTimersByTime(100);
      expect(complete).toHaveBeenCalledTimes(1);
      expect(teardown).toHaveBeenCalledTimes(1);
      expect(sub.closed).toBe(true);
      sub.unsubscribe();
      expect(teardown).toHaveBeenCalledTimes(1);
    });
  });

  test("error runs the teardown after the error handler", () => {
    const log: string[] = [];
    let fail = (_: unknown) => {};
    new Observable((observer) => {
      fail = (e) => observer.error(e);
      return () => log.push("teardown");
    }).subscribe({ error: () => log.push("error") });
    expect(log).toEqual([]);
    fail(new Error("x"));
    fail(new Error("y"));
    expect(log).toEqual(["error", "teardown"]);
  });

  test("runs the teardown right away when the producer completes synchronously", () => {
    const teardown = jest.fn();
    const sub = new Observable((observer) => {
      observer.complete();
      return teardown;
    }).subscribe({});
    expect(teardown).toHaveBeenCalledTimes(1);
    expect(sub.closed).toBe(true);
  });
});

describe("fromEvent", () => {
  test("emits each event fired on the target", () => {
    const target = new EventTarget();
    const types: string[] = [];
    fromEvent(target, "ping").subscribe((event) => types.push(event.type));
    target.dispatchEvent(new Event("ping"));
    target.dispatchEvent(new Event("pong"));
    target.dispatchEvent(new Event("ping"));
    expect(types).toEqual(["ping", "ping"]);
  });

  test("adds the listener on subscribe, not before", () => {
    const target = new EventTarget();
    const add = jest.spyOn(target, "addEventListener");
    const clicks = fromEvent(target, "click");
    expect(add).not.toHaveBeenCalled();
    clicks.subscribe(() => {});
    expect(add).toHaveBeenCalledTimes(1);
  });

  test("removes the listener on unsubscribe", () => {
    const target = new EventTarget();
    const remove = jest.spyOn(target, "removeEventListener");
    const next = jest.fn();
    const sub = fromEvent(target, "click").subscribe(next);
    target.dispatchEvent(new Event("click"));
    sub.unsubscribe();
    target.dispatchEvent(new Event("click"));
    expect(next).toHaveBeenCalledTimes(1);
    expect(remove).toHaveBeenCalledTimes(1);
    expect(remove.mock.calls[0][0]).toBe("click");
  });

  test("keeps separate listeners for separate subscribers", () => {
    const target = new EventTarget();
    const a = jest.fn();
    const b = jest.fn();
    const clicks = fromEvent(target, "click");
    const subA = clicks.subscribe(a);
    clicks.subscribe(b);
    target.dispatchEvent(new Event("click"));
    subA.unsubscribe();
    target.dispatchEvent(new Event("click"));
    expect(a).toHaveBeenCalledTimes(1);
    expect(b).toHaveBeenCalledTimes(2);
  });
});
```


