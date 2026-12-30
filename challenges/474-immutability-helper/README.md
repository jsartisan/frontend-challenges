<!--info-header-start--><h1>Immutability Helper <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/474-immutability-helper" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Build an `update` function that enables efficient immutable updates to nested data structures. Instead of manually spreading objects at every level, this helper allows you to specify deep changes using a declarative syntax.

### Signature

```ts
function update<T>(target: T, spec: UpdateSpec): T;
```

### Supported Operations

1. **`{$push: any[]}`** – Appends all items from the array to the target array.
2. **`{$set: any}`** – Replaces the target with a new value.
3. **`{$merge: object}`** – Merges properties into the target object.
4. **`{$apply: (value: any) => any}`** – Transforms the value using a custom function.

### Examples

```ts
// Push to array
const arr = [1, 2, 3];
update(arr, {$push: [4, 5]}); // [1, 2, 3, 4, 5]

// Set nested value
const state = { a: { b: { c: 1 } }, d: 2 };
update(state, {a: {b: {c: {$set: 3}}}}); 
// { a: { b: { c: 3 } }, d: 2 }

// Merge objects
update(state, {a: {b: {$merge: {e: 5}}}});
// { a: { b: { c: 1, e: 5 } }, d: 2 }

// Apply function
update([1, 2, 3], {0: {$apply: x => x * 2}});
// [2, 2, 3]
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,474,javascript&title=474%20-%20Immutability%20Helper%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A474+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->