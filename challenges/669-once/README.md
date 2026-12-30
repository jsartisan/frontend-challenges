<!--info-header-start--><h1>Once <img src="https://img.shields.io/badge/-easy-7aad0c" alt="easy"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23closure-999" alt="#closure"/> <img src="https://img.shields.io/badge/-%23utility-999" alt="#utility"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/669-once" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Some work should happen only one time, however many places ask for it: opening a database connection, loading a config file, registering a service worker, or sending an "app started" analytics event. Write a function `once(fn)` that returns a wrapped version of `fn` which runs `fn` at most one time.

```ts
const loadConfig = once(() => {
  console.log("reading config...");
  return { theme: "dark" };
});

loadConfig(); // logs "reading config...", returns { theme: "dark" }
loadConfig(); // logs nothing, returns the same object
```

**Rules**

- The first call runs `fn` with the arguments and `this` that it was called with, and returns what `fn` returns.
- Every later call returns that first result without running `fn` again, even if the arguments change. This includes results such as `undefined`, `null` and `0`.
- Each call to `once` makes a new wrapper with its own state, so wrapping the same `fn` twice gives two wrappers that each run it once.
- If `fn` throws, the error goes to the caller and the call does **not** count. The next call tries `fn` again. This lets a failed setup step be retried.
- If `fn` calls the wrapper again while it is still running, that inner call must not run `fn` a second time. It returns `undefined`.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,669,typescript&title=669%20-%20Once%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A669+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->