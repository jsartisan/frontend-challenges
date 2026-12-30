<!--info-header-start--><h1>useTimeout <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23react-999" alt="#react"/> <img src="https://img.shields.io/badge/-%23hooks-999" alt="#hooks"/> <img src="https://img.shields.io/badge/-%23timers-999" alt="#timers"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/600-usetimeout" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a custom React hook `useTimeout(callback, delay)` that runs `callback` once, `delay` milliseconds after the component mounts.

Calling `setTimeout` inside `useEffect` looks simple, but it gets tricky once the component re-renders. Your hook should behave like this:

- `callback` is called exactly once, after `delay` ms.
- Re-rendering the component with the same `delay` must **not** restart the timer.
- If a new `callback` is passed while the timer is running, the **latest** callback is the one that runs when the timer fires, and the timer is **not** restarted. This means an inline arrow function always sees fresh state.
- If `delay` changes, the old timer is cancelled and a new one starts with the new `delay`.
- If `delay` is `null`, no timer runs. Switching from `null` to a number starts the timer.
- The timer is cleared when the component unmounts, so `callback` never runs after that.

### Example

```jsx
function Toast({ message, onClose }) {
  const [hovered, setHovered] = useState(false);

  // close after 3 seconds, but pause while the user hovers the toast
  useTimeout(onClose, hovered ? null : 3000);

  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {message}
    </div>
  );
}
```

The hook does not need to return anything.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,600,react&title=600%20-%20useTimeout%20-%20react&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A600+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->