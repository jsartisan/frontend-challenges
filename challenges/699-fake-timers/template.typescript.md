```ts index.ts 
export class FakeClock {
  constructor(start: number = 0) {}

  get now(): number {}

  get pending(): number {}

  install(): void {}

  uninstall(): void {}

  tick(ms: number): void {}

  runAll(): number {}
}
```

```ts index.test.ts 
import { FakeClock } from "./index";

describe("FakeClock", () => {
  const realSetTimeout = globalThis.setTimeout;
  const realClearTimeout = globalThis.clearTimeout;
  const realSetInterval = globalThis.setInterval;
  const realClearInterval = globalThis.clearInterval;
  const realNow = Date.now;
  let clock: FakeClock;

  beforeEach(() => {
    clock = new FakeClock();
    clock.install();
  });

  afterEach(() => {
    try {
      clock.uninstall();
    } catch {}
    globalThis.setTimeout = realSetTimeout;
    globalThis.clearTimeout = realClearTimeout;
    globalThis.setInterval = realSetInterval;
    globalThis.clearInterval = realClearInterval;
    Date.now = realNow;
  });

  test("Date.now starts at 0 and moves with tick", () => {
    expect(Date.now()).toBe(0);
    clock.tick(250);
    expect(Date.now()).toBe(250);
    expect(clock.now).toBe(250);
  });

  test("the start time can be set", () => {
    clock.uninstall();
    clock = new FakeClock(1_000);
    clock.install();

    expect(Date.now()).toBe(1_000);
    clock.tick(5);
    expect(Date.now()).toBe(1_005);
  });

  test("a timeout runs only once its delay has passed", () => {
    const calls: string[] = [];
    setTimeout(() => calls.push("a"), 100);

    clock.tick(99);
    expect(calls).toEqual([]);
    clock.tick(1);
    expect(calls).toEqual(["a"]);
    clock.tick(1_000);
    expect(calls).toEqual(["a"]);
  });

  test("timeouts run in order of due time, ties in the order they were set", () => {
    const calls: string[] = [];
    setTimeout(() => calls.push("c"), 30);
    setTimeout(() => calls.push("a"), 10);
    setTimeout(() => calls.push("b1"), 20);
    setTimeout(() => calls.push("b2"), 20);

    clock.tick(30);
    expect(calls).toEqual(["a", "b1", "b2", "c"]);
  });

  test("Date.now inside a callback is the callback's due time", () => {
    const seen: number[] = [];
    setTimeout(() => seen.push(Date.now()), 40);
    setTimeout(() => seen.push(Date.now()), 70);

    clock.tick(100);
    expect(seen).toEqual([40, 70]);
    expect(Date.now()).toBe(100);
  });

  test("extra arguments are passed to the callback", () => {
    const fn = jest.fn();
    setTimeout(fn, 10, "x", 2);

    clock.tick(10);
    expect(fn).toHaveBeenCalledWith("x", 2);
  });

  test("a missing or negative delay counts as 0", () => {
    const calls: string[] = [];
    setTimeout(() => calls.push("none"));
    setTimeout(() => calls.push("negative"), -50);

    expect(calls).toEqual([]);
    clock.tick(0);
    expect(calls).toEqual(["none", "negative"]);
  });

  test("timers set inside a callback run in the same tick if they are due", () => {
    const calls: string[] = [];
    setTimeout(() => {
      calls.push("outer");
      setTimeout(() => calls.push("inner"), 20);
      setTimeout(() => calls.push("late"), 100);
    }, 10);

    clock.tick(50);
    expect(calls).toEqual(["outer", "inner"]);
    clock.tick(60);
    expect(calls).toEqual(["outer", "inner", "late"]);
  });

  test("setTimeout returns unique ids and clearTimeout cancels", () => {
    const fn = jest.fn();
    const a = setTimeout(fn, 10);
    const b = setTimeout(fn, 10);

    expect(a).not.toBe(b);
    clearTimeout(a);
    clock.tick(10);
    expect(fn).toHaveBeenCalledTimes(1);
  });

  test("a callback can cancel a timer that is due in the same tick", () => {
    const calls: string[] = [];
    let later: ReturnType<typeof setTimeout>;
    setTimeout(() => {
      calls.push("first");
      clearTimeout(later);
    }, 10);
    later = setTimeout(() => calls.push("second"), 20);

    clock.tick(30);
    expect(calls).toEqual(["first"]);
  });

  test("setInterval repeats until it is cleared", () => {
    const seen: number[] = [];
    const id = setInterval(() => seen.push(Date.now()), 30);

    clock.tick(100);
    expect(seen).toEqual([30, 60, 90]);
    clearInterval(id);
    clock.tick(100);
    expect(seen).toEqual([30, 60, 90]);
  });

  test("an interval can clear itself from its own callback", () => {
    let count = 0;
    const id = setInterval(() => {
      count += 1;
      if (count === 2) clearInterval(id);
    }, 10);

    clock.tick(100);
    expect(count).toBe(2);
  });

  test("clearTimeout and clearInterval both cancel any timer", () => {
    const fn = jest.fn();
    const interval = setInterval(fn, 10);
    const timeout = setTimeout(fn, 10);
    clearTimeout(interval);
    clearInterval(timeout);

    clock.tick(50);
    expect(fn).not.toHaveBeenCalled();
  });

  test("an interval with a delay below 1 runs every 1ms", () => {
    const fn = jest.fn();
    setInterval(fn, 0);

    clock.tick(5);
    expect(fn).toHaveBeenCalledTimes(5);
  });

  test("pending counts the timers that are still scheduled", () => {
    expect(clock.pending).toBe(0);
    const a = setTimeout(() => {}, 10);
    setTimeout(() => {}, 20);
    setInterval(() => {}, 5);
    expect(clock.pending).toBe(3);

    clearTimeout(a);
    expect(clock.pending).toBe(2);
    clock.tick(20);
    expect(clock.pending).toBe(1);
  });

  test("runAll runs every timer, moves the clock, and returns the count", () => {
    const calls: string[] = [];
    setTimeout(() => {
      calls.push("a");
      setTimeout(() => calls.push("c"), 500);
    }, 100);
    setTimeout(() => calls.push("b"), 200);

    expect(clock.runAll()).toBe(3);
    expect(calls).toEqual(["a", "b", "c"]);
    expect(Date.now()).toBe(600);
    expect(clock.pending).toBe(0);
  });

  test("runAll throws when timers never stop", () => {
    setInterval(() => {}, 10);

    expect(() => clock.runAll()).toThrow(Error);
  });

  test("uninstall puts the real functions back", () => {
    clock.uninstall();

    expect(globalThis.setTimeout).toBe(realSetTimeout);
    expect(globalThis.clearTimeout).toBe(realClearTimeout);
    expect(globalThis.setInterval).toBe(realSetInterval);
    expect(globalThis.clearInterval).toBe(realClearInterval);
    expect(Date.now).toBe(realNow);
  });

  test("installing twice throws", () => {
    expect(() => clock.install()).toThrow(Error);
  });
});
```


