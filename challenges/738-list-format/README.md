Apps often turn a list of names into one readable phrase: "Mia, Theo and Ana liked your post", or "Mia, Theo and 3 others are typing". Write a `listFormat(items, options)` function that builds that phrase.

```ts
listFormat([]); // ""
listFormat(["Mia"]); // "Mia"
listFormat(["Mia", "Theo"]); // "Mia and Theo"
listFormat(["Mia", "Theo", "Ana"]); // "Mia, Theo and Ana"

listFormat(["Mia", "Theo", "Ana", "Raj", "Lea"], { limit: 2 });
// "Mia, Theo and 3 others"

listFormat(["Theo", "Mia", "Theo", "Ana"], { unique: true, sorted: true });
// "Ana, Mia and Theo"

listFormat(["Mia", "Theo", "Ana"], { oxfordComma: true });
// "Mia, Theo, and Ana"
```

Rules:

- Skip empty strings and strings made only of whitespace.
- Two parts are joined with `" and "`. With three or more parts, every part except the last is joined with `", "`, and the last one is added with `" and "`.
- Don't change the input array.

Options (all optional):

- `unique`: remove duplicate items, keeping the first occurrence.
- `sorted`: sort the items in the default string order (the order `Array.prototype.sort` gives).
- `limit`: show at most this many items and replace the rest with `"N others"` (`"1 other"` when exactly one item is hidden). Ignore `limit` when it is below 1 or not smaller than the number of items.
- `oxfordComma`: add a comma before the final `" and "`, but only when there are three or more parts. `"1 other"`/`"N others"` counts as a part.

Apply the steps in this order: drop empty items, remove duplicates, sort, then apply the limit.
