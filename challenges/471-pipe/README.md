<!--info-header-start--><h1>Pipe <img src="https://img.shields.io/badge/-easy-7aad0c" alt="easy"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/471-pipe" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Function composition is a powerful technique where you combine multiple functions into a single function that executes them in sequence. Create a `pipe` utility that chains functions together from left to right.

### Signature

```ts
function pipe<T>(functions: Array<(arg: T) => T>): (arg: T) => T
```

### Behavior

1. **Input**: An array of functions that each accept one argument and return a value of the same type.
2. **Output**: A new function that applies each function in sequence, passing the result of one as input to the next.
3. **Execution**: Functions are applied from left to right (first to last in the array).

### Examples

```ts
const times = (y) => (x) => x * y;
const plus = (y) => (x) => x + y;
const subtract = (y) => (x) => x - y;
const divide = (y) => (x) => x / y;

const multiplyBy6 = pipe([times(2), times(3)]);
multiplyBy6(4); // (4 * 2) * 3 = 24

const complex = pipe([times(2), plus(3), times(4)]);
complex(5); // ((5 * 2) + 3) * 4 = 52
```

Further reading: https://whatthefuck.is/composition


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,471,javascript&title=471%20-%20Pipe%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A471+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->