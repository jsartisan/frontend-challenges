<!--info-header-start--><h1>Parallel async execution <img src="https://img.shields.io/badge/-easy-7aad0c" alt="easy"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/> <img src="https://img.shields.io/badge/-%23concurrency-999" alt="#concurrency"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/411-parallel-async-execution" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a function in JavaScript that takes:

1. A **list of async functions** (each returning a Promise).
2. A **callback function** to be executed after each async task finishes.

The function should:

* Start **all async tasks in parallel** (i.e., not sequentially).
* Invoke the callback **after every task is resolved or rejected**, passing in the result or error.

### Example

```js
const tasks = [
  () => Promise.resolve("Task 1 done"),
  () => new Promise((_, reject) => setTimeout(() => reject("Task 2 failed"), 100)),
  () => Promise.resolve("Task 3 done")
];

runParallel(tasks, (result) => {
  console.log("Callback received:", result);
});

/*
Expected output (order may vary since they run in parallel):
Callback received: Task 1 done
Callback received: Task 2 failed
Callback received: Task 3 done
*/
```

### Notes

* Ensure all tasks run **at the same time**.
* The callback should be invoked for **every task completion**.
* The function does not need to wait for all tasks to finish before invoking the callback—it triggers the callback as soon as each individual task completes.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,411,javascript&title=411%20-%20Parallel%20async%20execution%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A411+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->