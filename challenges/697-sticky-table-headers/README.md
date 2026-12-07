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
