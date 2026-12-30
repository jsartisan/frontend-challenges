<!--info-header-start--><h1>Priority-based Promise Executor <img src="https://img.shields.io/badge/-hard-de3d37" alt="hard"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/426-priority-based-promise-executor" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Design and implement a function `runWithPriority` that executes an array of **tasks** (functions returning promises) based on their assigned priority.

### Requirements

* Each task is represented as an object:
  `{ fn: () => Promise<any>, priority: number }`
* Tasks with **higher priority** should run before tasks with lower priority.
* If multiple tasks share the same priority, they should be executed in the order they appear.
* The function should return a promise that resolves with an array of results in the **execution order**.
* If a task rejects, the function should stop immediately and reject with that error.

### Example

```js
const tasks = [
  { fn: () => Promise.resolve('low'), priority: 1 },
  { fn: () => Promise.resolve('high'), priority: 3 },
  { fn: () => new Promise(res => setTimeout(() => res('medium'), 50)), priority: 2 }
];

runWithPriority(tasks).then(console.log);
// Output: ["high", "medium", "low"]

const failingTasks = [
  { fn: () => Promise.resolve('ok'), priority: 2 },
  { fn: () => Promise.reject('fail'), priority: 5 },
  { fn: () => Promise.resolve('skip'), priority: 1 }
];

runWithPriority(failingTasks).catch(console.error);
// Output: "fail"
```

### Constraints

* Input is always an array of objects with `fn` and `priority`.
* Must not execute any lower-priority task until all higher-priority ones are finished.
* Handle empty input gracefully (resolve with `[]`).


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,426,javascript&title=426%20-%20Priority-based%20Promise%20Executor%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A426+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->