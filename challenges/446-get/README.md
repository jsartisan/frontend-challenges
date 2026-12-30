<!--info-header-start--><h1>Get <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/446-get" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

`_.get(object, path, [defaultValue])` from Lodash lets you safely retrieve a deeply-nested property.
Re-implement this behaviour as a standalone `get` function.

### Signature

```ts
function get<T, R = unknown>(
  object: T,
  path: string | Array<string | number>,
  defaultValue?: R
): R | unknown
```

### Behaviour

1. `path` accepts either  
   • a dot-separated string (`"a.b[0].c"`), or  
   • an array of keys / indices (`["a", "b", 0, "c"]`).
2. If the resolved value is **`undefined`**, return `defaultValue` (or `undefined` if no default provided).
3. If the traversal hits a non-object/null before the path ends, also return `defaultValue`.
4. Keys containing dots or brackets should work when the array syntax is used (`["a.b"]`).

### Example

```ts
const obj = {
  a: { b: [{ c: 3 }] },
  x: 0,
};

get(obj, "a.b[0].c");              // 3
get(obj, ["a", "b", 0, "c"]);      // 3
get(obj, "a.b[1].c", "missing");   // "missing"
get(obj, "x.y.z", null);           // null
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,446,typescript&title=446%20-%20Get%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A446+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->