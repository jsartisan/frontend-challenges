<!--info-header-start--><h1>Group By <img src="https://img.shields.io/badge/-easy-7aad0c" alt="easy"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23arrays-999" alt="#arrays"/> <img src="https://img.shields.io/badge/-%23objects-999" alt="#objects"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/643-group-by" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Dashboards and reports constantly need to bucket a flat list: orders by status, logs by day, products by category. Write a function `groupBy(items, iteratee)` that splits an array into groups and returns an object that maps each group key to the items in it.

`iteratee` decides the key for each item. It is either:

- a **function** `(item, index) => key`, or
- a **property name**, in which case the key is `item[propertyName]`.

```ts
groupBy(["one", "two", "three", "four"], (word) => word.length);
// { "3": ["one", "two"], "4": ["four"], "5": ["three"] }

const orders = [
  { id: "a1", status: "shipped" },
  { id: "b2", status: "pending" },
  { id: "c3", status: "shipped" },
];
groupBy(orders, "status");
// {
//   shipped: [{ id: "a1", ... }, { id: "c3", ... }],
//   pending: [{ id: "b2", ... }],
// }
```

**Rules**

- Every key is converted to a string, so `1`, `true`, `null` and `undefined` become `"1"`, `"true"`, `"null"` and `"undefined"`.
- Items in each group keep their original order and are the same references as in the input (no copies).
- Do not mutate the input array. An empty array gives `{}`.
- Any string can be a key, including ones like `"constructor"`, `"toString"` or `"__proto__"`. Each of them must end up as its own group holding an array, not clash with something the result object inherits.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,643,typescript&title=643%20-%20Group%20By%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A643+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->