<!--info-header-start--><h1>Run Tasks with Dependencies <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/> <img src="https://img.shields.io/badge/-%23graphs-999" alt="#graphs"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/726-run-tasks-with-dependencies" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

A page often has to load several things where some depend on others: you need the user before you can fetch their posts, the config before any API call, and the posts and settings before you can render. Running everything one after another wastes time, and starting everything at once breaks the ordering. Write `runTasks`, which runs a set of named async tasks as early as their dependencies allow, with an optional limit on how many run at the same time.

```ts
const results = await runTasks(
  {
    config: { run: () => loadConfig() },
    user: { deps: ["config"], run: ({ config }) => fetchUser(config) },
    settings: { deps: ["config"], run: ({ config }) => fetchSettings(config) },
    posts: { deps: ["user"], run: ({ user }) => fetchPosts(user) },
  },
  { concurrency: 2 },
);
// config runs first. user and settings start together once it is done,
// and posts starts as soon as user is done, without waiting for settings.
// results: { config: ..., user: ..., settings: ..., posts: ... }
```

**API**

`runTasks(tasks, { concurrency? })` returns a promise.

- `tasks` is an object of named tasks. Each task has an optional `deps` array with the names of the tasks it needs, and a `run(results)` function that may return a value or a promise.
- `run` gets an object with the results of its own dependencies only, keyed by name. A task without dependencies gets `{}`.
- `concurrency` is the most tasks that may be running at once. It defaults to `Infinity`.

**Requirements**

- Before running anything, check the graph:
  - If a task lists a name that is not in `tasks`, reject with an `Error` whose message is `` `Task "${name}" depends on unknown task "${dep}"` ``.
  - If the dependencies form a cycle (a task depending on itself counts), reject with an `Error` whose message is `"Circular dependency detected"`.
  - In both cases, call no `run` at all.
- Start every task whose dependencies are all done, as long as fewer than `concurrency` tasks are running. Tasks without dependencies start synchronously inside `runTasks`.
- When more tasks are ready than there are free slots, start them in the order their keys appear in `tasks`.
- A task never waits on tasks it does not depend on, and each task runs exactly once, however many tasks depend on it.
- When every task has finished, resolve with an object of all results keyed by task name. With no tasks, resolve with `{}`.
- If a `run` throws or its promise rejects, reject with that error right away and start no more tasks. Tasks already running are left to finish, and their results and any later errors are ignored.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,726,typescript&title=726%20-%20Run%20Tasks%20with%20Dependencies%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A726+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->