<!--info-header-start--><h1>mapLimit <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/409-maplimit" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a `mapLimit` function that behaves like `Array.map`, but for asynchronous iteratees with a **concurrency limit**.

### Requirements

 * The returned promise **resolves to an array of results in the same order** as `inputs`.
 * No more than `limit` iteratees run concurrently.
 * If any iteratee calls back with a non-null error, the promise **rejects immediately**.
 * Each iteratee **must call its callback exactly once**.

### Example

```ts
mapLimit([1, 2, 3, 4, 5], 3, (n, cb) => {
  setTimeout(() => {
    cb(null, n * 2);
  }, 2000);
})
  .then(res => console.log(res))   // [2, 4, 6, 8, 10]
  .catch(console.error);
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,409,typescript&title=409%20-%20mapLimit%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A409+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->