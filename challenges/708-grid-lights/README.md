<!--info-header-start--><h1>Grid Lights <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23react-999" alt="#react"/> <img src="https://img.shields.io/badge/-%23ui--coding-999" alt="#ui-coding"/> <img src="https://img.shields.io/badge/-%23timers-999" alt="#timers"/> <img src="https://img.shields.io/badge/-%23state-999" alt="#state"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/708-grid-lights" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Build a `GridLights` component: a small board of lights that the user switches on one by one. Once every light is on, the board switches them off again by itself, one at a time, in the **reverse** of the order they were switched on.

```jsx
<GridLights
  layout={[
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1],
  ]}
  delay={300}
/>
```

Props:

- `layout`: a 2D array of `1`s and `0`s describing the board row by row. A `1` is a light; a `0` is an empty gap. Defaults to the 3×3 board above, which has no light in the middle. You can assume it does not change after the first render.
- `delay`: milliseconds between two lights turning off during the clear-out. Defaults to `300`.

Rendering:

- Lay the board out as a grid with one column per entry in a row.
- Every light is a `<button type="button">` with `aria-label="Row <r>, column <c>"` (1-based, so the top-left light is `Row 1, column 1`) and `aria-pressed` set to `"true"` when it is on and `"false"` when it is off.
- A gap renders an empty non-interactive element (for example a `<span>`) so the grid keeps its shape. Gaps are never buttons.

Behavior:

- All lights start off.
- Clicking a light that is off turns it on. Clicking a light that is already on does nothing.
- Nothing turns off while at least one light is still off, however long the user waits.
- As soon as the last light is switched on, the clear-out starts:
  - Every button is `disabled` until the clear-out has finished.
  - After `delay` ms the most recently switched-on light turns off, after another `delay` ms the one before it, and so on until the first one is off.
  - When the board is dark again, the buttons are enabled and a new round can start.
- Clear any pending timer when the component unmounts.
- It should behave the same inside `<StrictMode>`.

### Example

With the default board and `delay={300}`, the user clicks the lights in this order: bottom-right, top-left, then the other six. At the eighth click every button becomes disabled. 300 ms later the light from the eighth click turns off, 300 ms after that the seventh, and so on. Bottom-right, the first one clicked, is the last to turn off, 2400 ms after the eighth click, and then the board can be played again.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,708,react&title=708%20-%20Grid%20Lights%20-%20react&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A708+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->