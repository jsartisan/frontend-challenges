<!--info-header-start--><h1>Accessible Radio Group <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23accessibility-999" alt="#accessibility"/> <img src="https://img.shields.io/badge/-%23dom-999" alt="#dom"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/742-accessible-radio-group" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Size pickers, plan selectors and shipping options are often styled `<div>` cards instead of native radio buttons. They look great, but a keyboard user has to tab through every card and a screen reader has no idea that only one can be picked. The [WAI-ARIA radio group pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) fixes this with roles, `aria-checked` and a "roving tabindex": the whole group is one stop in the tab order, and the arrow keys move between the options.

Write a function `createRadioGroup(element, config)` that turns a container of option elements into an accessible radio group. Every option has a `data-value`, and an option with `data-disabled` can't be picked:

```html
<div id="size">
  <div data-value="s">Small</div>
  <div data-value="m">Medium</div>
  <div data-value="l" data-disabled>Large</div>
  <div data-value="xl">Extra large</div>
</div>
```

It returns an object with `getValue()`, `setValue(value)` and `destroy()`.

**Config** (every field is optional)

| Field | Default | Meaning |
| --- | --- | --- |
| `label` | none | Accessible name of the group, set as `aria-label` |
| `value` | none | Value of the option that starts checked |
| `onChange(value)` | none | Called with the new value every time the checked option changes |

**Roles and states**

- The container gets `role="radiogroup"`, plus `aria-label` only when `label` is given.
- Every option gets `role="radio"` and `aria-checked` (`"true"` for the checked one, `"false"` for the rest). Disabled options also get `aria-disabled="true"`.
- At most one option is checked. `getValue()` returns its `data-value`, or `null` when nothing is checked.
- A start value that is unknown or belongs to a disabled option checks nothing.

**Roving tabindex**

Exactly one option has `tabindex="0"`; every other option has `tabindex="-1"`.

- If an option is checked, it is the one with `tabindex="0"`.
- If nothing is checked, the first option that is not disabled gets `tabindex="0"`.
- Keep this up to date after every change.

**Keyboard** (on `keydown` of an option)

| Key | Action |
| --- | --- |
| <kbd>ArrowDown</kbd> / <kbd>ArrowRight</kbd> | Move focus to the next option and check it |
| <kbd>ArrowUp</kbd> / <kbd>ArrowLeft</kbd> | Move focus to the previous option and check it |
| <kbd>Space</kbd> | Check the focused option if it isn't checked yet |

- Arrow keys skip disabled options and wrap around: after the last option comes the first, and before the first comes the last.
- Call `preventDefault()` for these keys (so the page doesn't scroll). Leave every other key alone, and ignore keys pressed on anything that isn't an option.

**Mouse**

Clicking an option that isn't disabled checks it and moves focus to it. Clicking a disabled option does nothing.

**Changes**

- `setValue(value)` checks that option but does not move focus. Unknown or disabled values are ignored.
- `onChange` is called only when the checked option really changes: never for the start value, and never when a key, a click or `setValue` picks the option that is already checked.
- `destroy()` removes the keyboard and click handling.

```js
const sizes = createRadioGroup(document.getElementById("size"), {
  label: "T-shirt size",
  value: "m",
  onChange: (value) => console.log("size", value),
});

sizes.getValue(); // "m"
// ArrowDown on "Medium" skips the disabled "Large"
// focus moves to "Extra large", it gets checked and onChange logs "size xl"
sizes.setValue("s"); // checks "Small", focus stays where it was
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,742,javascript&title=742%20-%20Accessible%20Radio%20Group%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A742+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->