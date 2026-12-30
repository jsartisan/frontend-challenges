<!--info-header-start--><h1>Deep Clone <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/442-deep-clone" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a `deepClone` utility that returns a deep-copied version of any plain JavaScript data (objects, arrays, and primitives).

### Signature

```ts
function deepClone<T>(value: T): T
```

### Requirements

1. Supported inputs:
   * **Primitives** (`string`, `number`, `boolean`, `null`, `undefined`, `bigint`, `symbol`)
   * **Plain objects** (created with `{}` or `Object.create(null)`)
   * **Arrays**
2. For objects and arrays, **every nested level** must be cloned by value, never by reference.
3. Any value that is **not** a primitive, plain object, or array (e.g. `Date`, `RegExp`, `Map`, `Set`, functions, DOM nodes) should be returned **as-is** (shared reference).
4. Circular references are **out of scope** (you may assume the input is acyclic).

### Example

```ts
const original = {
  user: "Alice",
  scores: [1, 2, 3],
};

const copy = deepClone(original);
copy.scores.push(4);

console.log(original.scores); // [1, 2, 3]
console.log(copy.scores);    // [1, 2, 3, 4]
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,442,typescript&title=442%20-%20Deep%20Clone%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A442+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->