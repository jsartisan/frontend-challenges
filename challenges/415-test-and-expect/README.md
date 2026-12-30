<!--info-header-start--><h1>test and expect <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23testing-999" alt="#testing"/> <img src="https://img.shields.io/badge/-%23jest-999" alt="#jest"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/415-test-and-expect" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Most JavaScript projects use testing frameworks like **Jest** or **Mocha** that provide functions such as `test` and `expect`.

Your task is to implement a **very minimal testing utility** that mimics this behavior:

### Requirements

* Implement a global `test(name, fn)` function that:

  * Runs the function `fn`.
  * Logs ✅ if the test passes.
  * Logs ❌ if the test fails.
* Implement a global `expect(received)` function that returns an object with:

  * `toBe(expected)` → asserts strict equality.
  * `toEqual(expected)` → asserts deep equality (recursive object/array check).

### Example

```js
test('addition works', () => {
  expect(1 + 2).toBe(3);
});

test('array equality', () => {
  expect([1, 2, 3]).toEqual([1, 2, 3]);
});
```

Output:

```
✅ addition works
✅ array equality
```

If a test fails, it should show ❌ with the test name.

### Constraints

* Do not use external libraries.
* Focus only on `toBe` and `toEqual`.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,415,javascript&title=415%20-%20test%20and%20expect%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A415+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->