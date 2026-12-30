<!--info-header-start--><h1>Sampling <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/405-sampling" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a **sampling function** in TypeScript.
The function should take two arguments:

1. A callback function.
2. A number `count`.

The returned function should only execute the callback **once every `count` calls**, and ignore execution on other calls.

### Example

```ts
const fn = () => console.log("Hello");
const sampled = sampling(fn, 3);

sampled(); // not executed
sampled(); // not executed
sampled(); // executed -> "Hello"
sampled(); // not executed
sampled(); // not executed
sampled(); // executed -> "Hello"
```

In this example, the callback executes only on every 3rd call.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,405,typescript&title=405%20-%20Sampling%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A405+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->