<!--info-header-start--><h1>promisify <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/593-promisify" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Many older Node.js and browser APIs use the "error-first callback" style: the last argument is a callback that is called as `callback(error, result)`. If `error` is truthy, the operation failed; otherwise `result` holds the value.

Write a function `promisify(fn)` that takes such a function and returns a new function that returns a `Promise` instead.

- The returned function should accept the same arguments as `fn` (minus the callback).
- It should resolve with `result` when the callback is called without an error.
- It should reject with `error` when the callback receives an error.
- It should keep the `this` value it was called with, so methods still work.
- If `fn` throws synchronously, the promise should reject with that error.

```js
function readConfig(name, callback) {
  setTimeout(() => {
    if (!name) callback(new Error("name is required"));
    else callback(null, { name, debug: true });
  }, 10);
}

const readConfigAsync = promisify(readConfig);

await readConfigAsync("app"); // { name: "app", debug: true }
await readConfigAsync("");    // rejects with Error("name is required")
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,593,typescript&title=593%20-%20promisify%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A593+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->