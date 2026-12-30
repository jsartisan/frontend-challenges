<!--info-header-start--><h1>parallel() <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/513-parallel" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement an async function helper `parallel()` that executes multiple asynchronous functions concurrently and collects their results, similar to `Promise.all()`. Unlike `sequence()`, all functions run simultaneously rather than waiting for each other.

### Requirements

1. **Concurrent execution** – Execute all async functions simultaneously, not sequentially
2. **Result collection** – Collect all successful results into an array in the same order
3. **Error handling** – Return the first error encountered, ignoring subsequent errors or results
4. **Callback interface** – Each async function follows the Node.js callback pattern `(error, data) => void`
5. **Return async function** – `parallel()` should return a new async function that can be called

### Key Behaviors

- **Parallel execution** – All functions start simultaneously and run concurrently
- **Result ordering** – Results are collected in the same order as the input functions
- **Early error termination** – On first error, ignore remaining results and pass error to callback
- **Completion tracking** – Wait for all functions to complete before calling final callback
- **Flexible input** – Accept any number of async functions in the array

### Example

```js
const async1 = (callback) => {
  setTimeout(() => callback(null, 1), 100);
};

const async2 = (callback) => {
  setTimeout(() => callback(null, 2), 50);
};

const async3 = (callback) => {
  setTimeout(() => callback(null, 3), 150);
};

const all = parallel([async1, async2, async3]);

all((error, data) => {
  console.log(data); // [1, 2, 3]
}, 'initial');

// Error handling
const asyncFail = (callback) => {
  setTimeout(() => callback(new Error('Something failed')), 75);
};

const parallelWithError = parallel([async1, asyncFail, async3]);

parallelWithError((error, data) => {
  console.log(error.message); // "Something failed"
  console.log(data); // undefined
});
```

### Key Challenge

The function must coordinate multiple concurrent async operations, track completion status, handle the first error encountered, and collect results in the correct order while managing the callback-based async flow.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,513,javascript&title=513%20-%20parallel()%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A513+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->