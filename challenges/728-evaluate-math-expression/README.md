<!--info-header-start--><h1>Evaluate Math Expression <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23string-999" alt="#string"/> <img src="https://img.shields.io/badge/-%23parsing-999" alt="#parsing"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/728-evaluate-math-expression" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Calculator widgets, spreadsheet cells and "amount" inputs that accept `120*3 + 15` all need to turn a typed formula into a number. Reaching for `eval` or `new Function` is tempting, but it runs whatever the user typed as JavaScript. The safe way is to read the string yourself and compute the value.

Write `evaluate(expression)`. It takes a string with a math expression and returns its value as a number, without using `eval`, `new Function` or any other way of running the string as code.

```ts
evaluate("2 + 3 * 4"); // 14, * before +
evaluate("(2 + 3) * 4"); // 20, parentheses first
evaluate("10 - 4 - 3"); // 3, same-level operators go left to right
evaluate("-(1.5 + .5) * -3"); // 6, unary minus and decimals
evaluate("7 / 2"); // 3.5
evaluate("1 / 0"); // Infinity, plain JavaScript number math

evaluate("2 +"); // throws SyntaxError
evaluate("(1 + 2"); // throws SyntaxError
evaluate("2 ** 3"); // throws SyntaxError, ** is not supported
```

**What the expression may contain**

- Numbers made of digits with at most one decimal point: `42`, `3.5`, `.25`, `10.`. A number can't have two points (`1.2.3`).
- The binary operators `+`, `-`, `*` and `/`.
- Unary `-` and `+` in front of a number, a group or another unary operator: `-3`, `2*-3`, `-(1+2)`, `--5`.
- Parentheses for grouping, nested to any depth.
- Spaces, tabs and newlines between tokens, which are ignored.

**Rules**

1. Unary `-` and `+` bind tightest, then `*` and `/`, then `+` and `-`.
2. Operators of the same level are applied from left to right: `8 / 4 * 2` is `4`.
3. The result follows normal JavaScript number math, so `0.1 + 0.2` gives `0.30000000000000004` and dividing by zero gives `Infinity`, `-Infinity` or `NaN`.
4. Throw a `SyntaxError` for anything else, for example an empty string, `()`, a missing operand (`2+`, `*2`), two values in a row (`2 3`, `2(3)`), unbalanced parentheses, or any other character (`2^3`, `abc`).


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,728,typescript&title=728%20-%20Evaluate%20Math%20Expression%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A728+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->