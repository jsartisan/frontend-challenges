<!--info-header-start--><h1>First Bad Version <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/468-first-bad-version" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

You have multiple versions of a program, each numbered sequentially (starting from 0). Write a function that finds the **first bad version** given an `isBad(version)` predicate.

### Key Constraints

1. **All versions after the first bad version are also bad.**
2. Input versions are non-negative integers.
3. If no bad version exists, return `-1`.
4. Use **binary search** for optimal `O(log n)` performance.

### Signature

```ts
function firstBadVersion(isBad: (version: number) => boolean): (n: number) => number
```

The function returns another function that, given the total number of versions `n`, returns the first bad version index (or `-1`).

### Example

```ts
const isBad = (v) => v >= 4;  // version 4 and later are bad
const findFirst = firstBadVersion(isBad);

findFirst(10);  // returns 4
findFirst(3);   // returns -1 (no bad versions)
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,468,javascript&title=468%20-%20First%20Bad%20Version%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A468+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->