<!--info-header-start--><h1>Curry <img src="https://img.shields.io/badge/-easy-7aad0c" alt="easy"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/449-curry" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Currying is a functional-programming technique that transforms a function with **N** parameters into a series of functions that each take one or more of those parameters.  
In everyday JavaScript development, currying enables elegant composition patterns and partial application.

Your task is to write a generic `curry` helper.

### Function signature

```ts
function curry<F extends (...args: any[]) => any>(fn: F): Curried<F>;
```

`Curried<F>` must satisfy these rules at runtime:

1. The returned function keeps accepting arguments until it has received **all** parameters required by the original `fn`.
2. Each call may supply **one or more** arguments.
3. Once the total argument count is met, invoke `fn` and return its result.
4. Additional calls after completion are out of scope and may be ignored.

### Examples

```ts
const join = (a: string | number, b: string | number, c: string | number) => `${a}_${b}_${c}`;
const curriedJoin = curry(join);

curriedJoin(1, 2, 3);     // '1_2_3'
curriedJoin(1)(2, 3);      // '1_2_3'
curriedJoin(1, 2)(3);      // '1_2_3'
```

Further reading:
- https://en.wikipedia.org/wiki/Currying
- https://javascript.info/currying-partials
- https://lodash.com/docs/#curry


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,449,javascript&title=449%20-%20Curry%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A449+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->