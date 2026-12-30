<!--info-header-start--><h1>useLocalStorage <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23react-999" alt="#react"/> <img src="https://img.shields.io/badge/-%23hooks-999" alt="#hooks"/> <img src="https://img.shields.io/badge/-%23browser%20api-999" alt="#browser api"/> <img src="https://img.shields.io/badge/-%23storage-999" alt="#storage"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/623-uselocalstorage" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a custom React hook `useLocalStorage(key, initialValue)` that works like `useState`, but keeps the value saved in `localStorage` so it survives a page reload.

```js
const [value, setValue, remove] = useLocalStorage("theme", "light");
```

It returns a tuple:

- `value`: the current value.
- `setValue(next)`: sets a new value and saves it. Like `useState`, `next` can be a value or an updater function `(prev) => next`.
- `remove()`: deletes the key from `localStorage` and resets `value` back to the initial value.

Requirements:

- On first render, read the stored value for `key`. If nothing is stored, use `initialValue`. `initialValue` can also be a function, which is only called when it is needed (like the lazy initializer of `useState`).
- Values are saved with `JSON.stringify` and read with `JSON.parse`, so numbers, booleans, arrays and objects round-trip correctly. If the stored data is not valid JSON, fall back to `initialValue` instead of crashing.
- Calling `setValue` several times in the same event handler with updater functions must apply every update in order.
- `setValue` and `remove` must keep the **same identity** across renders.
- When another browser tab changes or removes the same key, the hook should update to match. Hint: the `storage` event fires on `window` in the *other* tabs. A removed key (`newValue === null`) resets to `initialValue`. Events for other keys are ignored.
- If `key` changes, the hook reads and writes the new key from then on.

### Example

```jsx
function ThemeToggle() {
  const [theme, setTheme, resetTheme] = useLocalStorage("theme", "light");

  return (
    <>
      <p>Current theme: {theme}</p>
      <button onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}>
        Toggle
      </button>
      <button onClick={resetTheme}>Reset</button>
    </>
  );
}
```

Reload the page and the theme you picked is still there. Open the page in two tabs and toggling in one updates the other.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,623,react&title=623%20-%20useLocalStorage%20-%20react&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A623+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->