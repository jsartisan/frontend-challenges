Icon buttons often rely on a tooltip to explain what they do. Many tooltips only appear on mouse hover, vanish the moment the pointer moves toward them, and are never announced by a screen reader. The [WAI-ARIA tooltip pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) and [WCAG 1.4.13 Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html) describe how a tooltip should behave so that keyboard, pointer and screen reader users all get the same hint.

Write a function `createTooltip(trigger, options)` that adds a tooltip to an existing element:

```html
<button id="save" aria-label="Save">💾</button>
```

It returns an object with `show()`, `hide()`, `isOpen()` and `destroy()`.

**Options**

| Field | Default | Meaning |
| --- | --- | --- |
| `text` | required | Text of the tooltip |
| `showDelay` | `300` | Milliseconds the pointer must rest on the trigger before the tooltip shows |
| `hideDelay` | `100` | Milliseconds to wait after the pointer leaves before the tooltip hides |

**Markup**

- Create a `<div role="tooltip">` that holds `text`, give it an `id` that no other element in the document uses, and append it to `document.body`. It starts with the `hidden` attribute set.
- Link the trigger to it with `aria-describedby`. If the trigger already has `aria-describedby`, keep those ids and add the tooltip id after them, separated by a space.
- Show and hide the tooltip by toggling its `hidden` property.

**Pointer**

- `mouseenter` on the trigger shows the tooltip after `showDelay`. If the pointer leaves before that, nothing is shown.
- `mouseleave` hides it after `hideDelay`.
- The tooltip must be hoverable: if the pointer moves from the trigger onto the tooltip (or back) within `hideDelay`, it stays open.

**Keyboard focus**

- `focus` on the trigger shows the tooltip right away, with no delay.
- `blur` hides it right away, unless the pointer is still over the trigger or the tooltip.
- While the trigger has focus, the pointer leaving does not hide the tooltip.

**Dismiss**

- Pressing <kbd>Escape</kbd> anywhere in the document (`keydown` on `document`) hides the tooltip and cancels a show that is still waiting. Focus does not move.
- A new `mouseenter` or `focus` after that shows it again as usual.

**API**

- `show()` and `hide()` open and close the tooltip at once and cancel any pending timer.
- `isOpen()` returns whether the tooltip is visible.
- `destroy()` cancels timers, removes every listener, removes the tooltip element and puts `aria-describedby` back the way it was (removing it if it wasn't there).

```js
const button = document.getElementById("save");
const tooltip = createTooltip(button, { text: "Save your changes" });

// <button id="save" aria-describedby="tooltip-1">
// <div role="tooltip" id="tooltip-1" hidden>Save your changes</div>

button.focus();     // tooltip shows at once
tooltip.isOpen();   // true
// press Escape     -> tooltip hides, focus stays on the button
tooltip.destroy();  // tooltip removed, aria-describedby removed
```
