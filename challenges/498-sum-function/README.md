<!--info-header-start--><h1>Sum Function <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/498-sum-function" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Create a `sum()` function that supports currying and chaining. The function should allow partial application and infinite chaining of arguments.

### Requirements

1. **Currying support** – `sum(1)` returns a function that can accept more arguments
2. **Chaining** – `sum(1)(2)(3)` should work and return the total sum
3. **Value comparison** – when compared with `==`, it should return the numeric sum
4. **Flexible arguments** – support any number of arguments in any combination

### Key Behaviors

- **Partial application** – `sum(1)` returns a function
- **Infinite chaining** – `sum(1)(2)(3)...` continues indefinitely
- **Value coercion** – the returned function should coerce to its numeric value
- **Multiple arguments** – each call can accept multiple arguments


### Example

```js
const sum1 = sum(1);
sum1(2) == 3;           // true
sum1(3) == 4;           // true

sum(1)(2)(3) == 6;      // true
sum(5)(-1)(2) == 6;     // true
sum(1, 2)(3) == 6;      // true (if multiple args supported)
```

### Signature

```ts
function sum(...args: number[]): SumFunction;
interface SumFunction {
  (...args: number[]): SumFunction;
  valueOf(): number;
}
```

### Key Challenge

The function needs to return an object that behaves like both a function (for chaining) and a number (for comparison).


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,498,javascript&title=498%20-%20Sum%20Function%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A498+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->