<Steps>

<Step title="Plan it before you code">

Try the challenge yourself first. If you're stuck, here's the idea in plain words, with no code yet.

Picture cutting a row of 7 items into groups of 3. You take the first 3, then the next 3, then whatever is left. So the function needs to:

1. Check that it got an array and a sensible group size, and complain otherwise.
2. Start at the beginning, copy out `size` items, then jump ahead by `size` and repeat until the array runs out.

If that's enough of a hint, go back to your editor. Otherwise, open the next step.

</Step>

<Step title="Reject bad input first">

The tests expect a `TypeError` when the first argument isn't an array, or when the size isn't a positive number. Handle those cases before anything else, so the rest of the function can trust its inputs.

`typeof size !== "number"` catches `"3"`, and `size < 1` catches `0` and `-1`.

<Sandpack>

```js index.js
export function chunk(array, size) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  if (typeof size !== "number" || size < 1) {
    throw new TypeError("Expected size to be a positive number");
  }

  return [];
}
```

</Sandpack>

The two error tests pass, and so does the empty-array test, because `[]` is the right answer there. The rest still fail.

</Step>

<Step title="Walk the array one chunk at a time">

Instead of moving one element at a time, move the index forward by `size`. At each stop, `array.slice(i, i + size)` copies exactly one chunk.

```
[1, 2, 3, 4, 5, 6, 7], size 3
 i = 0 → slice(0, 3) → [1, 2, 3]
 i = 3 → slice(3, 6) → [4, 5, 6]
 i = 6 → slice(6, 9) → [7]
```

<Sandpack>

```js index.js
export function chunk(array, size) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  if (typeof size !== "number" || size < 1) {
    throw new TypeError("Expected size to be a positive number");
  }

  const result = [];

  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }

  return result;
}
```

</Sandpack>

Every test passes now. Edit the code and the tests run again.

</Step>

<Step title="Why the edge cases come for free">

Two of the tests look like they need special handling, but they don't:

- **The last chunk is short.** `slice` stops at the end of the array even when `i + size` goes past it, so `slice(6, 9)` on a 7-element array returns `[7]`.
- **The size is larger than the array.** The loop runs once with `i = 0`, and `slice(0, 5)` returns the whole array: `[[1, 2, 3]]`.
- **The array is empty.** `0 < 0` is false, so the loop never runs and the result stays `[]`.

`slice` also copies, so changing a chunk later never changes the original array. The whole function runs in O(n) time.

</Step>

</Steps>
