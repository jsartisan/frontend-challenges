<!--info-header-start--><h1>useArray <img src="https://img.shields.io/badge/-easy-7aad0c" alt="easy"/> <img src="https://img.shields.io/badge/-%23react-999" alt="#react"/> <img src="https://img.shields.io/badge/-%23hooks-999" alt="#hooks"/> <img src="https://img.shields.io/badge/-%23state-999" alt="#state"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/613-usearray" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a custom React hook `useArray(initialValue)` that keeps an array in state and gives you small helpers to change it, so you don't have to write the same spread and `filter` code in every component.

```js
const { value, set, push, removeAt, update, filter, clear } = useArray([1, 2, 3]);
```

The returned object should contain:

- `value`: the current array. Defaults to `[]` when no `initialValue` is passed.
- `set(newArray)`: replaces the whole array.
- `push(...items)`: adds one or more items to the end.
- `removeAt(index)`: removes the item at `index`. If `index` is out of range, nothing changes.
- `update(index, item)`: replaces the item at `index` with `item`. If `index` is out of range, nothing changes.
- `filter(fn)`: keeps only the items for which `fn(item, index)` returns `true`.
- `clear()`: empties the array.

Requirements:

- Never mutate the current array. Every change must produce a new array so React re-renders.
- Calling several helpers in the same event handler must apply all of them in order. For example, `push(1); push(2); removeAt(0);` on an empty array leaves `[2]`.
- The helper functions must keep the **same identity** across renders, so they are safe to pass to memoized children or to put in a `useEffect` dependency list.

### Example

```jsx
function Tags() {
  const tags = useArray(["react", "hooks"]);

  return (
    <>
      {tags.value.map((tag, i) => (
        <span key={tag}>
          {tag} <button onClick={() => tags.removeAt(i)}>x</button>
        </span>
      ))}
      <button onClick={() => tags.push("state")}>Add tag</button>
      <button onClick={tags.clear}>Clear</button>
    </>
  );
}
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,613,react&title=613%20-%20useArray%20-%20react&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A613+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->