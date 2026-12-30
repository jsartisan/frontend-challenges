<!--info-header-start--><h1>Promise.finally <img src="https://img.shields.io/badge/-easy-7aad0c" alt="easy"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/420-promise-finally" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

JavaScript’s `Promise.prototype.finally` executes a callback when the promise is **settled** (resolved or rejected).

Your task is to **implement a polyfill** for `Promise.prototype.finally`.

### Requirements

* `finally(callback)` should run the `callback` once the promise settles, whether it resolves or rejects.
* The returned promise should:

  * Resolve with the original value if the promise was fulfilled.
  * Reject with the original reason if the promise was rejected.
* If the `callback` returns a promise, wait for it to finish before proceeding.

### Example

```js
Promise.resolve(42)
  .finally(() => console.log('done'))
  .then(value => console.log('resolved with', value));
// Output:
// done
// resolved with 42

Promise.reject('error')
  .finally(() => console.log('cleanup'))
  .catch(err => console.log('rejected with', err));
// Output:
// cleanup
// rejected with error
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,420,javascript&title=420%20-%20Promise.finally%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A420+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->