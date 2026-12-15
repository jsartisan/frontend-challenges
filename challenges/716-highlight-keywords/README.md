Search pages, docs sites and command palettes all show the matching part of each result in bold so you can see why it matched. That sounds like a one-line `replace`, but it gets tricky fast: two keywords can overlap (`"Java"` and `"aScr"` in `"JavaScript"`), one keyword can sit inside another, the user's text can contain `<` or `&`, and a keyword like `"$5.00"` must not be treated as a regular expression.

Write `highlightKeywords(text, keywords)`. It returns an HTML string where every part of `text` that matches any keyword is wrapped in `<mark>…</mark>`.

```ts
highlightKeywords("Hello world", ["world"]);
// "Hello <mark>world</mark>"

highlightKeywords("React and REACT", ["react"]);
// "<mark>React</mark> and <mark>REACT</mark>"

highlightKeywords("JavaScript", ["Java", "aScr"]);
// "<mark>JavaScr</mark>ipt"  (overlapping matches become one mark)

highlightKeywords("foobar baz", ["foo", "bar"]);
// "<mark>foobar</mark> baz"  (touching matches become one mark)

highlightKeywords("a < b && c", ["&&"]);
// "a &lt; b <mark>&amp;&amp;</mark> c"
```

**Rules**

1. Matching ignores case, but the output keeps the original text as written.
2. Every occurrence of every keyword counts, including occurrences inside words and occurrences that overlap each other (`"aa"` in `"aaaa"` marks all four letters).
3. Keywords are plain text. Characters such as `.`, `$` or `(` match only themselves.
4. Empty keywords are ignored. With no matches, the text is returned unchanged (apart from escaping).
5. If two marked parts overlap or touch, merge them into a single `<mark>`. The result never contains two `<mark>` elements side by side or one inside another.
6. The order of `keywords` does not change the result.
7. Match against the original text, then escape it for HTML: `&` → `&amp;`, `<` → `&lt;`, `>` → `&gt;`, `"` → `&quot;`, `'` → `&#39;`. So a keyword `"<"` matches a real `<`, and a keyword `"amp"` does not match the `&amp;` you add.
