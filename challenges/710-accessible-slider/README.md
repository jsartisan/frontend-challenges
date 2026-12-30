<!--info-header-start--><h1>Accessible Slider <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23accessibility-999" alt="#accessibility"/> <img src="https://img.shields.io/badge/-%23dom-999" alt="#dom"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/710-accessible-slider" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Volume controls, price filters and zoom levels are often built from a `<div>` with a draggable thumb. It looks fine, but a keyboard user can't move it and a screen reader announces nothing. The [WAI-ARIA slider pattern](https://www.w3.org/WAI/ARIA/apg/patterns/slider/) describes the roles, states and keys that make a custom slider usable without a mouse.

Write a function `createSlider(element, config)` that turns an empty element into an accessible slider:

```html
<div id="volume"></div>
```

It returns an object with `getValue()`, `setValue(value)` and `destroy()`.

**Config** (every field is optional)

| Field | Default | Meaning |
| --- | --- | --- |
| `min` | `0` | Lowest value |
| `max` | `100` | Highest value |
| `step` | `1` | Size of one step |
| `value` | `min` | Start value |
| `label` | none | Accessible name, set as `aria-label` |
| `formatValue(value)` | none | Returns a readable text for the value, set as `aria-valuetext` |
| `onChange(value)` | none | Called with the new value every time it changes |

**Roles and states**

- The element gets `role="slider"`, `tabindex="0"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-orientation="horizontal"`.
- Add `aria-label` only when `label` is given, and `aria-valuetext` only when `formatValue` is given. Both `aria-valuenow` and `aria-valuetext` always match the current value.

**Valid values**

A value is always on the step grid (`min`, `min + step`, `min + 2 * step`, ...) and between `min` and `max`. Any value you receive (the start value or `setValue`) is snapped to the nearest step, then clamped to the range. Values like `0.1 + 0.2` must come out as `0.3`, not `0.30000000000000004`. Ignore values that are not numbers.

**Keyboard** (on `keydown` of the element)

| Key | Action |
| --- | --- |
| <kbd>ArrowRight</kbd> / <kbd>ArrowUp</kbd> | Increase by one step |
| <kbd>ArrowLeft</kbd> / <kbd>ArrowDown</kbd> | Decrease by one step |
| <kbd>PageUp</kbd> / <kbd>PageDown</kbd> | Increase / decrease by a big step |
| <kbd>Home</kbd> / <kbd>End</kbd> | Go to `min` / `max` |

- A big step is a tenth of the range, rounded to a whole number of steps, and never less than one step.
- Call `preventDefault()` for these keys (so the page doesn't scroll). Leave every other key alone.
- The value never goes past `min` or `max`.

**Changes**

- `onChange` is called only when the value really changes, never for the start value, and never when a key or `setValue` leaves the value where it was.
- `destroy()` removes the keyboard handling.

```js
const slider = createSlider(document.getElementById("volume"), {
  min: 0,
  max: 50,
  step: 10,
  value: 20,
  label: "Volume",
  formatValue: (v) => `${v} percent`,
  onChange: (v) => console.log("volume", v),
});

// ArrowRight  -> 30, logs "volume 30", aria-valuetext "30 percent"
// End         -> 50
// ArrowRight  -> stays 50, nothing logged
slider.setValue(14); // snaps to 10
slider.getValue();   // 10
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,710,javascript&title=710%20-%20Accessible%20Slider%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A710+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->