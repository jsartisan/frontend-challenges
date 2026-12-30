<!--info-header-start--><h1>Accessible Toasts <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23accessibility-999" alt="#accessibility"/> <img src="https://img.shields.io/badge/-%23dom-999" alt="#dom"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/720-accessible-toasts" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

"Saved", "Copied to clipboard", "Upload failed": toast notifications pop up in a corner and fade away a few seconds later. For many people that's fine, but a screen reader user may never hear them, a keyboard user can't reach the close button before the toast is gone, and a slow reader loses the message halfway through. The [WAI-ARIA live region](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions) roles and the WCAG rules on [timing](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) and [status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) describe how to do it properly.

Write a function `createToaster(container, config)` that turns an empty element into an accessible toast area:

```html
<div id="toasts"></div>
```

It returns an object with `show(message, options)`, `dismiss(id)` and `destroy()`.

**Config** (every field is optional)

| Field | Default | Meaning |
| --- | --- | --- |
| `duration` | `5000` | Milliseconds an info toast stays open |
| `max` | `3` | Most toasts open at the same time |

**Structure**

- The container gets `role="region"` and `aria-label="Notifications"`.
- Right away, add two empty live regions inside it: one with `role="status"` and `aria-live="polite"`, one with `role="alert"` and `aria-live="assertive"`. A live region must already be in the page before text is added to it, or screen readers will not announce that text.
- Each toast is an element with `data-toast-id` (its id) and `data-type` (`"info"` or `"error"`). It holds the message in an element with class `toast-message`, and a `<button type="button" aria-label="Dismiss notification">`.
- Info toasts go into the polite region, error toasts into the assertive one. New toasts are added at the end.
- The message is plain text. Never parse it as HTML.

**`show(message, { type, duration })`**

- `type` is `"info"` (default) or `"error"`. Returns the toast's id: `1`, `2`, `3`, ...
- An info toast closes after `duration` ms (the per-toast value wins over the config). An error toast stays open until the user closes it, unless the call gives it a `duration`.
- A `duration` of `0` or `Infinity` keeps the toast open.
- When there are more than `max` toasts, close the oldest ones.

**Closing**

- Clicking a toast's button closes it. <kbd>Escape</kbd> pressed inside a toast closes that toast.
- `dismiss(id)` closes a toast and returns `true`, or returns `false` if no such toast is open.
- If the closed toast held focus, move focus to the next toast's button, or else to the previous toast's button. If it did not hold focus, leave focus where it is.

**Pausing**

- While the pointer is over the container (`mouseenter` / `mouseleave`) or focus is inside it (`focusin` / `focusout`), every timer is paused. Toasts shown during a pause wait too.
- When neither is true any more, each toast resumes with the time it had left, not a fresh `duration`.
- Closing the last focused toast ends the focus pause, because focus is no longer inside.

**`destroy()`** removes the toasts, both live regions, the container's `role` and `aria-label`, every timer and every listener.

```js
const toaster = createToaster(document.getElementById("toasts"), { duration: 4000 });

toaster.show("Draft saved");                      // 1, closes after 4s
toaster.show("Upload failed", { type: "error" }); // 2, announced at once, stays open
toaster.dismiss(2);                                // true

// Pointer moves over the toasts 3s after toast 1 opened:
// toast 1 stays while the pointer is there, then closes 1s after it leaves.
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,720,javascript&title=720%20-%20Accessible%20Toasts%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A720+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->