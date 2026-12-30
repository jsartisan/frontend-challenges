<!--info-header-start--><h1>Squash Object <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23object-999" alt="#object"/> <img src="https://img.shields.io/badge/-%23recursion-999" alt="#recursion"/> <img src="https://img.shields.io/badge/-%23utility-999" alt="#utility"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/692-squash-object" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Logging tools, form libraries and analytics events often want data as one flat level of keys, such as `"user.address.city"`, instead of nested objects. Write `squashObject(obj, separator?)` that turns a nested object into a flat one, where each key is the path to a value with its parts joined by `separator` (a dot by default).

```ts
const event = {
  user: { id: 7, address: { city: "Lisbon" } },
  items: [{ sku: "A1" }, { sku: "B2" }],
  ok: true,
};

squashObject(event);
// {
//   "user.id": 7,
//   "user.address.city": "Lisbon",
//   "items.0.sku": "A1",
//   "items.1.sku": "B2",
//   "ok": true,
// }

squashObject({ a: { b: 1 } }, "/");
// { "a/b": 1 }
```

**Rules**

- Walk into **plain objects** (made with `{}` or `Object.create(null)`) and **arrays**. For arrays, the index is the key part (`"items.0"`).
- Every other value is a leaf and is copied as it is: numbers, strings, booleans, `null`, `undefined`, functions, and objects that are not plain, such as `Date` or `Map`.
- An empty object or empty array inside the input is kept as a value (`{ a: {} }` gives `{ a: {} }`), so no key is lost.
- Keep keys in the order they appear in the input.
- Do not change the input. An empty input gives `{}`.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,692,typescript&title=692%20-%20Squash%20Object%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A692+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->