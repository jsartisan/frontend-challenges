```ts index.ts 
export type Task<T = unknown> = {
  deps?: string[];
  run: (results: Record<string, unknown>) => T | Promise<T>;
};

export type RunTasksOptions = {
  concurrency?: number;
};

export function runTasks(
  tasks: Record<string, Task>,
  options: RunTasksOptions = {},
): Promise<Record<string, unknown>> {}
```

```ts index.test.ts 
import { runTasks } from "./index";

// A promise you can settle from outside, to control when each task finishes.
function deferred<T = unknown>() {
  let resolve!: (value: T) => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

// Let pending promise callbacks run.
const flush = () => new Promise((r) => setTimeout(r, 0));

describe("runTasks", () => {
  test("resolves with every task's result keyed by name", async () => {
    const results = await runTasks({
      a: { run: () => 1 },
      b: { run: async () => "two" },
      c: { run: () => Promise.resolve([3]) },
    });
    expect(results).toEqual({ a: 1, b: "two", c: [3] });
  });

  test("resolves with an empty object when there are no tasks", async () => {
    await expect(runTasks({})).resolves.toEqual({});
  });

  test("starts tasks without dependencies right away", () => {
    const started: string[] = [];
    runTasks({
      a: { run: () => { started.push("a"); return new Promise(() => {}); } },
      b: { run: () => { started.push("b"); return new Promise(() => {}); } },
    });
    expect(started).toEqual(["a", "b"]);
  });

  test("passes only the task's own dependency results to run", async () => {
    const seen: Record<string, unknown> = {};
    const results = await runTasks({
      user: { run: () => ({ id: 7 }) },
      settings: { run: () => ({ theme: "dark" }) },
      posts: {
        deps: ["user"],
        run: (r) => { seen.posts = r; return ["hello"]; },
      },
      page: {
        deps: ["posts", "settings"],
        run: (r) => { seen.page = r; return "rendered"; },
      },
    });
    expect(seen.posts).toEqual({ user: { id: 7 } });
    expect(seen.page).toEqual({ posts: ["hello"], settings: { theme: "dark" } });
    expect(results.page).toBe("rendered");
  });

  test("starts a task only after all of its dependencies finish", async () => {
    const a = deferred();
    const b = deferred();
    const started: string[] = [];
    const done = runTasks({
      c: { deps: ["a", "b"], run: () => { started.push("c"); return "c"; } },
      a: { run: () => { started.push("a"); return a.promise; } },
      b: { run: () => { started.push("b"); return b.promise; } },
    });
    expect(started).toEqual(["a", "b"]);
    a.resolve("A");
    await flush();
    expect(started).toEqual(["a", "b"]);
    b.resolve("B");
    await expect(done).resolves.toEqual({ a: "A", b: "B", c: "c" });
    expect(started).toEqual(["a", "b", "c"]);
  });

  test("does not wait for unrelated slow tasks", async () => {
    const slow = deferred();
    const started: string[] = [];
    runTasks({
      slow: { run: () => slow.promise },
      fast: { run: () => "fast" },
      next: { deps: ["fast"], run: () => { started.push("next"); return 1; } },
    });
    await flush();
    expect(started).toEqual(["next"]);
  });

  test("runs at most `concurrency` tasks at a time", async () => {
    const gates: Record<string, ReturnType<typeof deferred>> = {};
    let running = 0;
    let peak = 0;
    const task = (name: string) => ({
      run: async () => {
        running++;
        peak = Math.max(peak, running);
        gates[name] = deferred();
        await gates[name].promise;
        running--;
        return name;
      },
    });
    const done = runTasks(
      { a: task("a"), b: task("b"), c: task("c"), d: task("d"), e: task("e") },
      { concurrency: 2 },
    );
    expect(Object.keys(gates)).toEqual(["a", "b"]);
    gates.b.resolve(undefined);
    await flush();
    expect(Object.keys(gates)).toEqual(["a", "b", "c"]);
    gates.a.resolve(undefined);
    await flush();
    expect(Object.keys(gates)).toEqual(["a", "b", "c", "d"]);
    gates.c.resolve(undefined);
    gates.d.resolve(undefined);
    await flush();
    gates.e.resolve(undefined);
    await expect(done).resolves.toEqual({ a: "a", b: "b", c: "c", d: "d", e: "e" });
    expect(peak).toBe(2);
  });

  test("when several tasks are ready, starts them in the order they are listed", async () => {
    const started: string[] = [];
    const root = deferred();
    const task = (name: string, deps: string[] = []) => ({
      deps,
      run: () => { started.push(name); return name === "root" ? root.promise : new Promise(() => {}); },
    });
    runTasks(
      {
        z: task("z", ["root"]),
        root: task("root"),
        y: task("y", ["root"]),
        x: task("x", ["root"]),
      },
      { concurrency: 2 },
    );
    expect(started).toEqual(["root"]);
    root.resolve("r");
    await flush();
    expect(started).toEqual(["root", "z", "y"]);
  });

  test("rejects with the first error and starts no more tasks", async () => {
    const error = new Error("boom");
    const other = deferred();
    const started: string[] = [];
    const done = runTasks(
      {
        bad: { run: () => { started.push("bad"); return Promise.reject(error); } },
        other: { run: () => { started.push("other"); return other.promise; } },
        afterBad: { deps: ["bad"], run: () => { started.push("afterBad"); } },
        afterOther: { deps: ["other"], run: () => { started.push("afterOther"); } },
        queued: { run: () => { started.push("queued"); } },
      },
      { concurrency: 2 },
    );
    await expect(done).rejects.toBe(error);
    other.resolve("late");
    await flush();
    expect(started).toEqual(["bad", "other"]);
  });

  test("rejects when run throws synchronously", async () => {
    const error = new Error("sync");
    await expect(
      runTasks({
        a: { run: () => 1 },
        b: { deps: ["a"], run: () => { throw error; } },
      }),
    ).rejects.toBe(error);
  });

  test("ignores later failures after the first one", async () => {
    const first = deferred();
    const second = deferred();
    const done = runTasks({
      a: { run: () => first.promise },
      b: { run: () => second.promise },
    });
    first.reject(new Error("first"));
    second.reject(new Error("second"));
    await expect(done).rejects.toThrow("first");
  });

  test("rejects on an unknown dependency without running anything", async () => {
    const run = jest.fn();
    await expect(
      runTasks({ a: { run }, b: { deps: ["a", "missing"], run } }),
    ).rejects.toThrow('Task "b" depends on unknown task "missing"');
    expect(run).not.toHaveBeenCalled();
  });

  test("rejects on a dependency cycle without running anything", async () => {
    const run = jest.fn();
    await expect(
      runTasks({
        ok: { run },
        a: { deps: ["c"], run },
        b: { deps: ["a"], run },
        c: { deps: ["b"], run },
      }),
    ).rejects.toThrow("Circular dependency detected");
    expect(run).not.toHaveBeenCalled();
  });

  test("rejects when a task depends on itself", async () => {
    const run = jest.fn();
    await expect(runTasks({ a: { deps: ["a"], run } })).rejects.toThrow(
      "Circular dependency detected",
    );
    expect(run).not.toHaveBeenCalled();
  });

  test("runs a shared dependency only once", async () => {
    const config = jest.fn(() => ({ url: "/api" }));
    const results = await runTasks({
      config: { run: config },
      users: { deps: ["config"], run: (r) => `${(r.config as { url: string }).url}/users` },
      posts: { deps: ["config"], run: (r) => `${(r.config as { url: string }).url}/posts` },
    });
    expect(config).toHaveBeenCalledTimes(1);
    expect(results).toEqual({ config: { url: "/api" }, users: "/api/users", posts: "/api/posts" });
  });
});
```


