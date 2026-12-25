```ts index.ts 
export function anySignal(
  signals: Array<AbortSignal | null | undefined>,
): AbortSignal {}

export function timeoutSignal(ms: number): AbortSignal {}
```

```ts index.test.ts 
import { anySignal, timeoutSignal } from "./index";

function spyListeners(signal: AbortSignal) {
  const added: EventListenerOrEventListenerObject[] = [];
  const removed: EventListenerOrEventListenerObject[] = [];
  const add = signal.addEventListener.bind(signal);
  const remove = signal.removeEventListener.bind(signal);
  signal.addEventListener = ((type: string, fn: any, opts?: any) => {
    if (type === "abort") added.push(fn);
    add(type, fn, opts);
  }) as any;
  signal.removeEventListener = ((type: string, fn: any, opts?: any) => {
    if (type === "abort") removed.push(fn);
    remove(type, fn, opts);
  }) as any;
  // A listener added with { once: true } is gone after it fires,
  // so count it as removed once the signal has aborted.
  return {
    active: () =>
      signal.aborted ? 0 : added.filter((fn) => !removed.includes(fn)).length,
  };
}

describe("anySignal", () => {
  const realAny = (AbortSignal as any).any;
  const realTimeout = (AbortSignal as any).timeout;

  beforeEach(() => {
    (AbortSignal as any).any = () => {
      throw new Error("Do not use AbortSignal.any");
    };
    (AbortSignal as any).timeout = () => {
      throw new Error("Do not use AbortSignal.timeout");
    };
  });

  afterEach(() => {
    (AbortSignal as any).any = realAny;
    (AbortSignal as any).timeout = realTimeout;
    jest.useRealTimers();
  });

  test("returns a signal that is not aborted while no input is", () => {
    const a = new AbortController();
    const b = new AbortController();
    const signal = anySignal([a.signal, b.signal]);

    expect(signal).toBeInstanceOf(AbortSignal);
    expect(signal.aborted).toBe(false);
    expect(signal).not.toBe(a.signal);
    expect(signal).not.toBe(b.signal);
  });

  test("aborts when any input aborts, with that input's reason", () => {
    const a = new AbortController();
    const b = new AbortController();
    const signal = anySignal([a.signal, b.signal]);

    b.abort("user left the page");

    expect(signal.aborted).toBe(true);
    expect(signal.reason).toBe("user left the page");
  });

  test("keeps the first reason when more inputs abort later", () => {
    const a = new AbortController();
    const b = new AbortController();
    const signal = anySignal([a.signal, b.signal]);
    const reason = new Error("first");

    a.abort(reason);
    b.abort(new Error("second"));

    expect(signal.reason).toBe(reason);
  });

  test("fires a single abort event", () => {
    const a = new AbortController();
    const b = new AbortController();
    const signal = anySignal([a.signal, b.signal]);
    const onAbort = jest.fn();
    signal.addEventListener("abort", onAbort);

    a.abort();
    b.abort();

    expect(onAbort).toHaveBeenCalledTimes(1);
  });

  test("passes on the default AbortError reason", () => {
    const a = new AbortController();
    const signal = anySignal([a.signal]);

    a.abort();

    expect(signal.reason).toBe(a.signal.reason);
    expect(signal.reason.name).toBe("AbortError");
  });

  test("is already aborted when an input already is", () => {
    const a = new AbortController();
    const b = new AbortController();
    const c = new AbortController();
    b.abort("b went first");
    c.abort("c went second");

    const signal = anySignal([a.signal, b.signal, c.signal]);

    expect(signal.aborted).toBe(true);
    expect(signal.reason).toBe("b went first");
  });

  test("does not listen to anything when an input is already aborted", () => {
    const a = new AbortController();
    const b = new AbortController();
    b.abort();
    const spy = spyListeners(a.signal);

    anySignal([a.signal, b.signal]);

    expect(spy.active()).toBe(0);
  });

  test("skips null and undefined entries", () => {
    const a = new AbortController();
    const signal = anySignal([undefined, a.signal, null]);

    expect(signal.aborted).toBe(false);
    a.abort("done");
    expect(signal.reason).toBe("done");
  });

  test("never aborts for an empty list", () => {
    const signal = anySignal([]);
    expect(signal.aborted).toBe(false);
  });

  test("stops listening to the other inputs once it aborts", () => {
    const a = new AbortController();
    const b = new AbortController();
    const c = new AbortController();
    const spies = [a, b, c].map((ctrl) => spyListeners(ctrl.signal));

    anySignal([a.signal, b.signal, c.signal]);
    expect(spies.map((s) => s.active())).toEqual([1, 1, 1]);

    b.abort();

    expect(spies.map((s) => s.active())).toEqual([0, 0, 0]);
  });

  test("works when the same signal is listed twice", () => {
    const a = new AbortController();
    const signal = anySignal([a.signal, a.signal]);
    const onAbort = jest.fn();
    signal.addEventListener("abort", onAbort);

    a.abort("once");

    expect(signal.reason).toBe("once");
    expect(onAbort).toHaveBeenCalledTimes(1);
  });

  test("can combine signals that were combined before", () => {
    const a = new AbortController();
    const b = new AbortController();
    const c = new AbortController();
    const inner = anySignal([a.signal, b.signal]);
    const outer = anySignal([inner, c.signal]);

    b.abort("deep");

    expect(outer.aborted).toBe(true);
    expect(outer.reason).toBe("deep");
  });
});

describe("timeoutSignal", () => {
  const realTimeout = (AbortSignal as any).timeout;

  beforeEach(() => {
    jest.useFakeTimers();
    (AbortSignal as any).timeout = () => {
      throw new Error("Do not use AbortSignal.timeout");
    };
  });

  afterEach(() => {
    (AbortSignal as any).timeout = realTimeout;
    jest.useRealTimers();
  });

  test("aborts after the given time", () => {
    const signal = timeoutSignal(1000);

    jest.advanceTimersByTime(999);
    expect(signal.aborted).toBe(false);

    jest.advanceTimersByTime(1);
    expect(signal.aborted).toBe(true);
  });

  test("uses a TimeoutError DOMException as the reason", () => {
    const signal = timeoutSignal(50);
    jest.advanceTimersByTime(50);

    expect(signal.reason.name).toBe("TimeoutError");
    expect(typeof signal.reason.message).toBe("string");
  });

  test("fires the abort event once", () => {
    const signal = timeoutSignal(10);
    const onAbort = jest.fn();
    signal.addEventListener("abort", onAbort);

    jest.advanceTimersByTime(100);

    expect(onAbort).toHaveBeenCalledTimes(1);
  });

  test("combines with a user signal: whichever comes first wins", () => {
    const user = new AbortController();
    const fast = anySignal([user.signal, timeoutSignal(100)]);
    jest.advanceTimersByTime(100);
    expect(fast.reason.name).toBe("TimeoutError");

    const user2 = new AbortController();
    const cancelled = anySignal([user2.signal, timeoutSignal(100)]);
    user2.abort("cancel");
    jest.advanceTimersByTime(100);
    expect(cancelled.reason).toBe("cancel");
  });
});
```


