<!--info-header-start--><h1>Retry Promises N Times <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23typescript-999" alt="#typescript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/> <img src="https://img.shields.io/badge/-%23retry-999" alt="#retry"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/428-retry-promises-n-times" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a function `retryPromise` that retries executing a **promise-returning function** up to `n` times if it fails.

### Requirements

* Input is a function `fn` that returns a promise, and an integer `n` (maximum retry attempts).
* If `fn` resolves at any attempt, return its resolved value immediately.
* If all attempts fail, reject with the last error.
* Each retry should only be triggered when the previous attempt fails.
* The function should work even if `n = 0` (i.e., try only once).

### Example

```ts
let count = 0;
const unreliable = () => {
  count++;
  return count < 3
    ? Promise.reject('fail')
    : Promise.resolve('success');
};

retryPromise(unreliable, 5).then(console.log).catch(console.error);
// Output: "success"

retryPromise(() => Promise.reject('always fails'), 2)
  .then(console.log)
  .catch(console.error);
// Output: "always fails"
```

### Constraints

* `fn` is always a function that returns a promise.
* `n` is a non-negative integer.
* Must reject immediately if the final attempt fails.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,428,typescript&title=428%20-%20Retry%20Promises%20N%20Times%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A428+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->