<!--info-header-start--><h1>Curry with Placeholder <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/455-curry-with-placeholder" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

This is a follow-up to the basic currying problem.  In addition to regular currying, the new `curry` helper must support **placeholders** that allow arguments to be supplied out of order.

### Requirements

1. Expose a static `curry.placeholder` symbol (or unique value).  Users pass this placeholder in any position to mark an argument as *to be provided later*.
2. As soon as every non-placeholder parameter has been supplied, and **all placeholders have been filled**, invoke the original function.
3. Support supplying **one or more** arguments per call, mixing real values and placeholders.
4. Preserve behavior of the previous curry implementation: collect arguments until arity is satisfied.

### Signature

```ts
const _: unique symbol;          // exported via curry.placeholder
function curry<F extends (...args: any[]) => any>(fn: F): Curried<F>;
```

### Examples

```ts
const join = (a: any, b: any, c: any) => `${a}_${b}_${c}`;
const curriedJoin = curry(join);
const _ = curry.placeholder;

curriedJoin(1, 2, 3);           // '1_2_3'
curriedJoin(_, 2)(1, 3);        // '1_2_3'
curriedJoin(_, _, _)(1)(_, 3)(2); // '1_2_3'
```

Further reading:
- https://javascript.info/currying-partials
- https://lodash.com/docs/4.17.15#curry
- https://github.com/planttheidea/curriable


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,455,javascript&title=455%20-%20Curry%20with%20Placeholder%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A455+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->