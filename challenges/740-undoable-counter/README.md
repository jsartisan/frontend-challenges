Build an `UndoableCounter` component: a number you can nudge up or down in steps, with a log of every change and buttons to undo and redo them. It is a small version of the undo stack that editors and design tools keep.

```jsx
<UndoableCounter initialValue={0} limit={20} />
```

Props:

- `initialValue`: the number the counter starts at, and goes back to on **Reset**. Defaults to `0`.
- `limit`: the most changes the history keeps. Defaults to `20`. You can assume both props do not change after the first render.

Rendering:

- An `<output aria-label="Count">` that shows the current number.
- Six step buttons labelled `-100`, `-10`, `-1`, `+1`, `+10` and `+100`. Clicking one adds that amount to the count. The count may go below zero.
- Buttons labelled `Undo`, `Redo` and `Reset`.
- A `<table aria-label="History">` with a header row (`Action`, `Before`, `After`) in `<thead>` and one row per change in `<tbody>`, newest first. Each row has three cells: the button label (such as `+10`), the count before the change, and the count after it.

Undo and redo:

- **Undo** reverts the newest change in the history: the count goes back to that row's "before" value, and the row leaves the table.
- **Redo** puts back the change that was undone most recently: the count goes to its "after" value, and the row returns to the top of the table. Several undos can be redone one by one, in the reverse order they were undone.
- Clicking a step button after an undo starts a new branch: everything that could have been redone is thrown away.
- **Undo** is disabled when the history is empty, and **Redo** is disabled when there is nothing to redo.

Limit and reset:

- The history holds at most `limit` rows. When a change (a step click or a redo) would go past it, the oldest row is dropped, and that change can no longer be undone.
- **Reset** sets the count back to `initialValue` and clears both the history and anything that could be redone.

### Example

With `limit={3}`:

1. Click `+10`, `+1`, `+100`. The count is `111` and the table reads `+100 11 111`, `+1 10 11`, `+10 0 10`.
2. Click `-1`. The count is `110`. The table only has room for three rows, so the oldest one (`+10 0 10`) is dropped.
3. Click **Undo** twice. The `-1` and `+100` rows leave the table, the count is `11`, and only `+1 10 11` remains.
4. Click **Undo** once more. The count is `10` and **Undo** is now disabled, because the change from `0` to `10` fell out of the history.
5. Click **Redo**. The count is `11` again. Then click `-10`: the count is `1` and **Redo** is disabled, because the redo of `+100` and `-1` was thrown away.
