<!--info-header-start--><h1>race() <img src="https://img.shields.io/badge/-easy-7aad0c" alt="easy"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/515-race" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement an async function helper `race()` that executes multiple asynchronous functions concurrently and returns the result of the first function to complete, similar to `Promise.race()`. Unlike `parallel()`, it finishes as soon as any function completes or encounters an error.

### Requirements

1. **Concurrent execution** – Execute all async functions simultaneously
2. **First completion wins** – Return the result of the first function to complete (success or error)
3. **Early termination** – Stop and ignore remaining functions once first result is received
4. **Callback interface** – Each async function follows the Node.js callback pattern `(error, data) => void`
5. **Return async function** – `race()` should return a new async function that can be called

### Key Behaviors

- **Parallel execution** – All functions start simultaneously and run concurrently
- **First-wins semantics** – Return the first result (success or error) and ignore the rest
- **Immediate completion** – Call final callback as soon as any function completes
- **No result collection** – Don't wait for or collect results from other functions
- **Flexible input** – Accept any number of async functions in the array

### Example

```js
const async1 = (callback) => {
  setTimeout(() => callback(null, 1), 300);
};

const async2 = (callback) => {
  setTimeout(() => callback(null, 2), 100);
};

const async3 = (callback) => {
  setTimeout(() => callback(null, 3), 200);
};

const first = race([async1, async2, async3]);

first((error, data) => {
  console.log(data); // 2, since async2 completes first
});

// Error handling
const asyncFail = (callback) => {
  setTimeout(() => callback(new Error('Something failed')), 50);
};

const raceWithError = race([async1, asyncFail, async3]);

raceWithError((error, data) => {
  console.log(error.message); // "Something failed"
  console.log(data); // undefined
});
```

### Key Challenge

The function must coordinate multiple concurrent async operations and return the first result (success or error) while ignoring all subsequent completions.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,515,javascript&title=515%20-%20race()%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A515+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->