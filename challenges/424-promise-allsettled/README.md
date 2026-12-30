<!--info-header-start--><h1>Promise.allSettled <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/> <img src="https://img.shields.io/badge/-%23polyfill-999" alt="#polyfill"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/424-promise-allsettled" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a polyfill function `promiseAllSettled` that works like `Promise.allSettled`.

### Requirements

* Accepts an **array of promises (or values)**.
* Returns a promise that resolves once **all input promises have settled**.
* The result should be an array of objects with:

  * `{ status: "fulfilled", value: ... }` if the promise resolved.
  * `{ status: "rejected", reason: ... }` if the promise rejected.
* Order of results must match the order of the input promises.
* Must not short-circuit on rejection (unlike `Promise.all`).

### Example

```js
const promises = [
  Promise.resolve(1),
  Promise.reject('fail'),
  42
];

promiseAllSettled(promises).then(console.log);

// Output:
// [
//   { status: "fulfilled", value: 1 },
//   { status: "rejected", reason: "fail" },
//   { status: "fulfilled", value: 42 }
// ]
```

### Constraints

* Do not use `Promise.allSettled` directly.
* Must handle non-promise values correctly (treat them as fulfilled).


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,424,javascript&title=424%20-%20Promise.allSettled%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A424+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->