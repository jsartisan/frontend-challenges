Some apps shrink repetitive text with a small notation: a number followed by a group in parentheses means "repeat this group that many times". For example `3(ab)` stands for `ababab`, and groups can sit inside other groups.

Write `uncompress(input)` that expands this notation back into the full string.

```ts
uncompress("3(ab)");       // "ababab"
uncompress("a2(bc)d");     // "abcbcd"
uncompress("2(a3(b))");    // "abbbabbb"
uncompress("x0(abc)y");    // "xy"
uncompress("hello");       // "hello"
```

The rules:

- A count is one or more digits (`0` to `9`) and must be followed right away by `(`. The group runs to its matching `)`.
- The group's contents are expanded first, then repeated `count` times. A count of `0`, or an empty group like `5()`, produces nothing.
- Groups can be nested to any depth.
- Every other character (letters, spaces, symbols) is copied as it is.
- Throw a `SyntaxError` when the input is not valid:
  - a count that is not followed by `(`, like `3ab` or `ab3`;
  - a `(` with no count in front of it, like `(ab)`;
  - a `)` with no matching `(`, or a `(` that is never closed.

Inputs can be nested thousands of levels deep, so make sure your solution doesn't overflow the call stack.
