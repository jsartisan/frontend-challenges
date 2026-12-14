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
