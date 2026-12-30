<!--info-header-start--><h1>Execute Promises in Series <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/422-execute-promises-in-series" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a function `runInSeries` that takes an **array of functions**, where each function returns a promise, and executes them **one after another** (in series).

The function should return a promise that resolves with an array of results, in the same order as the functions.

If any promise rejects, stop execution and reject immediately with that error.

### Example

```js
const tasks = [
  () => Promise.resolve(1),
  () => new Promise(res => setTimeout(() => res(2), 100)),
  () => Promise.resolve(3)
];

runInSeries(tasks).then(console.log);
// Output: [1, 2, 3]

const failingTasks = [
  () => Promise.resolve('a'),
  () => Promise.reject('error'),
  () => Promise.resolve('c')
];

runInSeries(failingTasks).catch(console.error);
// Output: error
```

### Constraints

* Input is always an array of functions returning promises.
* Execution must be strictly sequential (no overlapping).
* Handle empty array input → should resolve to `[]`.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,422,javascript&title=422%20-%20Execute%20Promises%20in%20Series%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A422+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->