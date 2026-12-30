<!--info-header-start--><h1>useMediaQuery <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23react-999" alt="#react"/> <img src="https://img.shields.io/badge/-%23hooks-999" alt="#hooks"/> <img src="https://img.shields.io/badge/-%23browser%20api-999" alt="#browser api"/> <img src="https://img.shields.io/badge/-%23responsive-999" alt="#responsive"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/645-usemediaquery" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a custom React hook `useMediaQuery(query, defaultValue)` that tells a component whether a CSS media query currently matches, and re-renders the component when that changes.

```js
const isWide = useMediaQuery("(min-width: 768px)");
const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
```

Arguments:

- `query`: any media query string, the same text you would write after `@media` in CSS.
- `defaultValue`: the value to return when the browser cannot answer the question. Defaults to `false`.

It returns a boolean: `true` while the query matches, `false` otherwise.

Requirements:

- The very first render must already return the right value. Don't render `false` first and then fix it in an effect, because that makes the layout flicker.
- When the query starts or stops matching (the window is resized, the user switches the OS to dark mode, and so on), the component re-renders with the new value. Hint: `window.matchMedia(query)` returns a `MediaQueryList` that fires a `change` event.
- Changes to other media queries must not re-render the component.
- If `query` changes, the hook follows the new query from then on and stops listening to the old one.
- Clean up: when the component unmounts, no listener may be left behind.
- Several components using the same query must always agree on the value.
- If `window.matchMedia` does not exist (very old browsers, some test environments) or the code runs on the server, return `defaultValue` instead of crashing.

### Example

```jsx
function Layout() {
  const isWide = useMediaQuery("(min-width: 768px)");

  return isWide ? <SidebarLayout /> : <MobileLayout />;
}
```

Drag the browser window narrower than 768px and the layout switches to the mobile one. Drag it wider and the sidebar comes back, with no page reload.

Bonus: think about which built-in React hook is designed for subscribing to a value that lives outside React.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,645,react&title=645%20-%20useMediaQuery%20-%20react&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A645+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->