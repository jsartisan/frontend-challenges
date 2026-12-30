<!--info-header-start--><h1>Highlight Keywords <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23string-999" alt="#string"/> <img src="https://img.shields.io/badge/-%23utility-999" alt="#utility"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/716-highlight-keywords" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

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


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,716,typescript&title=716%20-%20Highlight%20Keywords%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A716+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->