<!--info-header-start--><h1>List Format <img src="https://img.shields.io/badge/-easy-7aad0c" alt="easy"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23string-999" alt="#string"/> <img src="https://img.shields.io/badge/-%23utility-999" alt="#utility"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/738-list-format" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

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


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,738,typescript&title=738%20-%20List%20Format%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A738+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->