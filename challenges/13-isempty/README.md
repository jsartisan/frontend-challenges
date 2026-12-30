<!--info-header-start--><h1>IsEmpty <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23lodash-999" alt="#lodash"/></h1><blockquote><p>by Albin <a href="https://github.com/albinAppsmith" target="_blank">@albinAppsmith</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/13-isempty" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Write a JavaScript function called `isEmpty` that takes a single argument and checks if it represents an empty object, collection, map, or set. The function should return `true` if the input is empty and `false` otherwise.

**Example:**

```javascript
isEmpty({}); // true
isEmpty([]); // true
isEmpty(new Map()); // true
isEmpty(new Set()); // true

isEmpty({ name: "John" }); // false
isEmpty([1, 2, 3]); // false
isEmpty(
  new Map([
    ["a", 1],
    ["b", 2],
  ]),
); // false
isEmpty(new Set([1, 2, 3])); // false
```

<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,13,javascript&title=13%20-%20IsEmpty%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A13+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->
