```ts index.ts 
export type IntervalState = "idle" | "running" | "paused" | "stopped";

export type ResumableInterval = {
  start(): void;
  pause(): void;
  stop(): void;
  readonly state: IntervalState;
};

export function createResumableInterval<A extends unknown[]>(
  callback: (...args: A) => void,
  delay: number,
  ...args: A
): ResumableInterval {}
```

```ts index.test.ts 
import { createResumableInterval } from "./index";

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

describe("createResumableInterval", () => {
  test("throws a RangeError for a negative or non-finite delay", () => {
    const noop = () => {};

    expect(() => createResumableInterval(noop, -1)).toThrow(RangeError);
    expect(() => createResumableInterval(noop, NaN)).toThrow(RangeError);
    expect(() => createResumableInterval(noop, Infinity)).toThrow(RangeError);
  });

  test("does nothing until start is called", () => {
    const callback = jest.fn();
    const timer = createResumableInterval(callback, 100);

    jest.advanceTimersByTime(1000);

    expect(callback).not.toHaveBeenCalled();
    expect(timer.state).toBe("idle");
  });

  test("calls the callback every delay ms after start", () => {
    const callback = jest.fn();
    const timer = createResumableInterval(callback, 100);

    timer.start();
    expect(timer.state).toBe("running");
    expect(callback).not.toHaveBeenCalled();

    jest.advanceTimersByTime(99);
    expect(callback).toHaveBeenCalledTimes(0);
    jest.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);
    jest.advanceTimersByTime(300);
    expect(callback).toHaveBeenCalledTimes(4);
  });

  test("passes the extra arguments to every call", () => {
    const callback = jest.fn();
    const timer = createResumableInterval(callback, 50, "save", 3);

    timer.start();
    jest.advanceTimersByTime(100);

    expect(callback).toHaveBeenCalledTimes(2);
    expect(callback).toHaveBeenNthCalledWith(1, "save", 3);
    expect(callback).toHaveBeenNthCalledWith(2, "save", 3);
  });

  test("pause stops the calls", () => {
    const callback = jest.fn();
    const timer = createResumableInterval(callback, 100);

    timer.start();
    jest.advanceTimersByTime(250);
    timer.pause();
    expect(timer.state).toBe("paused");

    jest.advanceTimersByTime(1000);
    expect(callback).toHaveBeenCalledTimes(2);
  });

  test("resuming waits only for the time left in the paused period", () => {
    const callback = jest.fn();
    const timer = createResumableInterval(callback, 100);

    timer.start();
    jest.advanceTimersByTime(130); // 1 call, 30ms into the second period
    timer.pause();
    jest.advanceTimersByTime(5000);

    timer.start();
    jest.advanceTimersByTime(69);
    expect(callback).toHaveBeenCalledTimes(1);
    jest.advanceTimersByTime(1); // 70ms left from the paused period
    expect(callback).toHaveBeenCalledTimes(2);

    // After that it is back to the full delay.
    jest.advanceTimersByTime(99);
    expect(callback).toHaveBeenCalledTimes(2);
    jest.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(3);
  });

  test("time left adds up across several pauses", () => {
    const callback = jest.fn();
    const timer = createResumableInterval(callback, 100);

    timer.start();
    jest.advanceTimersByTime(40);
    timer.pause();
    jest.advanceTimersByTime(500);

    timer.start();
    jest.advanceTimersByTime(40);
    timer.pause();
    jest.advanceTimersByTime(500);

    timer.start();
    jest.advanceTimersByTime(19);
    expect(callback).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  test("calling start while running does not add a second interval", () => {
    const callback = jest.fn();
    const timer = createResumableInterval(callback, 100);

    timer.start();
    jest.advanceTimersByTime(50);
    timer.start();
    timer.start();

    jest.advanceTimersByTime(50);
    expect(callback).toHaveBeenCalledTimes(1);
    jest.advanceTimersByTime(100);
    expect(callback).toHaveBeenCalledTimes(2);
  });

  test("calling pause twice keeps the time left from the first pause", () => {
    const callback = jest.fn();
    const timer = createResumableInterval(callback, 100);

    timer.start();
    jest.advanceTimersByTime(60);
    timer.pause();
    jest.advanceTimersByTime(30);
    timer.pause();

    timer.start();
    jest.advanceTimersByTime(39);
    expect(callback).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  test("pause before start does nothing", () => {
    const callback = jest.fn();
    const timer = createResumableInterval(callback, 100);

    timer.pause();
    expect(timer.state).toBe("idle");

    timer.start();
    jest.advanceTimersByTime(100);
    expect(callback).toHaveBeenCalledTimes(1);
  });

  test("stop ends the interval for good", () => {
    const callback = jest.fn();
    const timer = createResumableInterval(callback, 100);

    timer.start();
    jest.advanceTimersByTime(100);
    timer.stop();
    expect(timer.state).toBe("stopped");

    timer.start();
    timer.pause();
    jest.advanceTimersByTime(1000);

    expect(callback).toHaveBeenCalledTimes(1);
    expect(timer.state).toBe("stopped");
  });

  test("stop works from the paused and idle states too", () => {
    const paused = createResumableInterval(jest.fn(), 100);
    paused.start();
    paused.pause();
    paused.stop();
    expect(paused.state).toBe("stopped");

    const idleCallback = jest.fn();
    const idle = createResumableInterval(idleCallback, 100);
    idle.stop();
    idle.start();
    jest.advanceTimersByTime(500);
    expect(idle.state).toBe("stopped");
    expect(idleCallback).not.toHaveBeenCalled();
  });

  test("the callback can pause the interval from inside a call", () => {
    let timer: ReturnType<typeof createResumableInterval>;
    const callback = jest.fn(() => {
      if (callback.mock.calls.length === 2) timer.pause();
    });
    timer = createResumableInterval(callback, 100);

    timer.start();
    jest.advanceTimersByTime(1000);
    expect(callback).toHaveBeenCalledTimes(2);
    expect(timer.state).toBe("paused");

    // Paused right at a call, so a full period is left.
    timer.start();
    jest.advanceTimersByTime(100);
    expect(callback).toHaveBeenCalledTimes(3);
  });

  test("the callback can stop the interval from inside a call", () => {
    let timer: ReturnType<typeof createResumableInterval>;
    const callback = jest.fn(() => timer.stop());
    timer = createResumableInterval(callback, 100);

    timer.start();
    jest.advanceTimersByTime(1000);

    expect(callback).toHaveBeenCalledTimes(1);
    expect(timer.state).toBe("stopped");
  });

  test("a callback that throws does not stop later calls", () => {
    const callback = jest.fn(() => {
      throw new Error("flaky");
    });
    const timer = createResumableInterval(callback, 100);

    timer.start();
    expect(() => jest.advanceTimersByTime(100)).toThrow("flaky");
    expect(() => jest.advanceTimersByTime(100)).toThrow("flaky");
    expect(callback).toHaveBeenCalledTimes(2);
  });

  test("each interval keeps its own timing", () => {
    const fast = jest.fn();
    const slow = jest.fn();
    const a = createResumableInterval(fast, 50);
    const b = createResumableInterval(slow, 200);

    a.start();
    b.start();
    jest.advanceTimersByTime(100);
    a.pause();
    jest.advanceTimersByTime(300);

    expect(fast).toHaveBeenCalledTimes(2);
    expect(slow).toHaveBeenCalledTimes(2);
  });
});
```


