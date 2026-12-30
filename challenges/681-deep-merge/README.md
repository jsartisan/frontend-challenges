<!--info-header-start--><h1>Deep Merge <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23object-999" alt="#object"/> <img src="https://img.shields.io/badge/-%23recursion-999" alt="#recursion"/> <img src="https://img.shields.io/badge/-%23utility-999" alt="#utility"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/681-deep-merge" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Apps often build their settings in layers: a set of defaults, then what the team saved, then what the user picked. A plain spread (`{ ...defaults, ...user }`) only works one level deep. If the user sets just `theme.font.size`, the spread throws away every other key inside `theme`. Write `deepMerge(target, source)` that combines two objects at every level of nesting.

```ts
const defaults = {
  theme: { color: "blue", font: { size: 14, family: "sans" } },
  plugins: ["spellcheck"],
};
const user = {
  theme: { font: { size: 16 } },
  plugins: ["wordcount"],
};

deepMerge(defaults, user);
// {
//   theme: { color: "blue", font: { size: 16, family: "sans" } },
//   plugins: ["spellcheck", "wordcount"],
// }
```

**Rules**

- Return a **new** object. Do not change `target` or `source`, and do not share nested plain objects or arrays with them: editing the result must never change an input.
- When both sides hold a **plain object** (made with `{}` or `Object.create(null)`) for a key, merge them with the same rules.
- When both sides hold an **array**, join them: the target's items first, then the source's.
- In every other case the **source value wins**. This includes `null`, and keys where the two types do not match (an object over an array, a number over an object, and so on).
- If the source value is `undefined`, keep the target value.
- Values that are objects but not plain, such as `Date`, `Map` or class instances, are copied over as they are, not merged or cloned.
- Skip any `__proto__` key in the inputs, so that a merge of untrusted JSON can't change `Object.prototype`.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,681,typescript&title=681%20-%20Deep%20Merge%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A681+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->