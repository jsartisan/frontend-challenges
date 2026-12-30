<!--info-header-start--><h1>Sticky Table Headers <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23css-999" alt="#css"/> <img src="https://img.shields.io/badge/-%23table-999" alt="#table"/> <img src="https://img.shields.io/badge/-%23accessibility-999" alt="#accessibility"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/697-sticky-table-headers" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Timetables, pricing grids and comparison tables often have more rows and columns than fit on screen. When the user scrolls such a table, they lose track of which column or row a value belongs to unless the headers stay in view. With `position: sticky`, CSS can keep the header row pinned to the top and the first column pinned to the left without any JavaScript.

You are given the markup for a bus timetable: one row per stop, one column per trip. The table sits inside a `.table-wrapper` scroll container that already has `role="region"`, an accessible name taken from the caption and `tabindex="0"`. Write only CSS in `styles.css` (no JavaScript, and no changes to the HTML) so that the page meets these requirements.

**The scroll container**

- `.table-wrapper` is at most `960px` wide, at most `360px` tall and centered horizontally. The table is wider and taller than that, so the wrapper scrolls in both directions. The page itself must not scroll sideways.
- Keyboard users can Tab to the wrapper and scroll it with the arrow keys. When it has keyboard focus, it shows a clearly visible focus ring of at least `2px`. Use `:focus-visible` so that the ring doesn't show on mouse clicks.

**Sticky headers**

- The header row (`thead th`) stays pinned to the top edge of the wrapper while the table scrolls vertically.
- The stop names (`tbody th`, the first column) stay pinned to the left edge of the wrapper while the table scrolls horizontally.
- The top-left "Stop" cell stays pinned to both edges and is always drawn above the other cells. The header row is drawn above the body cells, and the stop names are drawn above the times that scroll under them.
- Sticky cells have an opaque background, so the cells that scroll under them never show through.
- Hint: sticky cells and `border-collapse: collapse` don't work well together, because the borders scroll away from the cells. Use `border-collapse: separate` with `border-spacing: 0`, and draw any borders on the cells.

**Readability**

- No cell wraps its text: every stop name and every time stays on one line.
- The times are aligned to the end of their cells and use tabular figures (`font-variant-numeric: tabular-nums`), so the digits line up in each column. The stop names and the caption are aligned to the start.
- The body rows are zebra-striped: every other row has a different background. The stripe also covers the sticky stop name in that row.

```text
scrolled down and to the right

┌──────────────┬─────────┬─────────┬─────────┐
│ Stop         │ Trip 104│ Trip 105│ Trip 106│  ← pinned to the top
├──────────────┼─────────┼─────────┼─────────┤
│ City Library │   07:27 │   07:52 │   08:17 │
│ Riverside Pk │   07:31 │   07:56 │   08:21 │  ← striped
│ Mill Street  │   07:34 │   07:59 │   08:24 │
└──────────────┴─────────┴─────────┴─────────┘
  ↑ pinned to the left
```

The colors and typography are already provided, so you can focus on the scrolling and layout.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,697,vanilla&title=697%20-%20Sticky%20Table%20Headers%20-%20vanilla&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A697+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->