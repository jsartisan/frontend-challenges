<!--info-header-start--><h1>Html string encoder <img src="https://img.shields.io/badge/-hard-de3d37" alt="hard"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23string-999" alt="#string"/> <img src="https://img.shields.io/badge/-%23parsing-999" alt="#parsing"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/413-html-string-encoder" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a function that takes a **string** and an **array of styles** representing the HTML encoding of substrings, and returns the encoded HTML string.

Each style is an array `[start, end, tag]` where:

* `start` (inclusive) and `end` (exclusive) are indices in the string.
* `tag` is an HTML tag (e.g., `"b"`, `"i"`, `"u"`).
* Styles can overlap, and nested tags should be placed correctly.
* Overlapping styles must maintain correct ordering: inner tags open **after** outer tags if they start later, and close **before** if they end earlier.

### Example

```ts
const str = 'Hello, world'; 
const styleArr = [[0, 2, 'i'], [4, 9, 'b'], [7, 10, 'u']];

console.log(encodeHTML(str, styleArr));
// Output: "<i>Hel</i>l<b>o, w<u>orl</u></b><u>d</u>"
```

### Explanation

* Characters `0–2`: wrapped in `<i>` → `<i>Hel</i>`
* Characters `4–9`: wrapped in `<b>` → `<b>o, w…</b>`
* Characters `7–10`: wrapped in `<u>`; overlaps with bold, so placed **inside** `<b>` for overlapping range, and continues after `<b>` ends.

This behavior is similar to how **WYSIWYG editors** handle style ranges.

### Constraints

* Input string length ≤ 10^5
* Number of styles ≤ 10^4
* Tags are valid HTML inline tags.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,413,typescript&title=413%20-%20Html%20string%20encoder%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A413+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->