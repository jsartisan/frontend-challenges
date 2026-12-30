<!--info-header-start--><h1>Custom Promise <img src="https://img.shields.io/badge/-hard-de3d37" alt="hard"/> <img src="https://img.shields.io/badge/-%23typescript-999" alt="#typescript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/430-custom-promise" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a custom `MyPromise` class that reproduces the **core behaviour** of the native JavaScript `Promise`.

### Requirements

* Constructor accepts an executor `(resolve, reject) => void`.
* Support instance methods:
  * `then(onFulfilled?, onRejected?)`
  * `catch(onRejected?)`
  * `finally(onFinally?)`
* Handlers must run **asynchronously** (micro-task style).
* Each `then` returns a **new** promise to enable chaining.
* Handle edge-cases:
  * Errors thrown inside executor or callbacks.
  * Returning a promise/thenable from within `then`.
  * `finally` executes on both resolve and reject.

### Example

```ts
const p = new MyPromise((resolve) => {
  setTimeout(() => resolve(42), 100);
});

p.then(v => v * 2)
 .then(console.log); // 84 (after ~100 ms)

new MyPromise((_, reject) => reject('error'))
  .catch(console.log); // "error"
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,430,typescript&title=430%20-%20Custom%20Promise%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A430+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->