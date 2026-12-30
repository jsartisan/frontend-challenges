<!--info-header-start--><h1>Set Value at Path <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23objects-999" alt="#objects"/> <img src="https://img.shields.io/badge/-%23utility-999" alt="#utility"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/655-set-value-at-path" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Forms, settings panels and state reducers often need to write a value deep inside a nested object without knowing in advance which levels already exist. Write a function `set(object, path, value)` that writes `value` at `path`, creating whatever is missing on the way.

This is the write side of the existing [Get](https://frontend-challenges.pawan.dev/challenges/446-get) challenge.

`path` is either:

- a **string** with dot and bracket syntax, such as `"a.b[0].c"` or `"a.b.0.c"`, or
- an **array** of keys, such as `["a", "b", 0, "c"]`. Keys in an array are used as-is, so `["file.txt"]` is one key.

```ts
const settings = { theme: { color: "red" } };

set(settings, "theme.color", "blue");
// { theme: { color: "blue" } }

set(settings, "editor.tabs[0].title", "main.ts");
// {
//   theme: { color: "blue" },
//   editor: { tabs: [{ title: "main.ts" }] },
// }

set(settings, ["recent", "notes.md"], 3);
// adds recent: { "notes.md": 3 }
```

**Rules**

- Mutate `object` in place and return that same object.
- When a level along the path is missing, or holds a primitive or `null`, replace it with a new container. Make it an **array** when the next key is a whole array index (`0`, `1`, `42`, but not `"01"`, `"-1"` or `"1x"`), and a plain **object** otherwise.
- Leave everything not on the path untouched, and keep existing nested objects and arrays (do not copy them).
- `value` can be anything, including `undefined` and `null`.
- An empty path (`""` or `[]`) changes nothing.
- If any key on the path is `__proto__`, `constructor` or `prototype`, change nothing. A `set` helper that runs on user input must never be able to modify `Object.prototype`.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,655,typescript&title=655%20-%20Set%20Value%20at%20Path%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A655+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->