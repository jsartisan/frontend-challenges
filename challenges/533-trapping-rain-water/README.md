<!--info-header-start--><h1>Trapping Rain Water <img src="https://img.shields.io/badge/-hard-de3d37" alt="hard"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23arrays-999" alt="#arrays"/> <img src="https://img.shields.io/badge/-%23two--pointers-999" alt="#two-pointers"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/533-trapping-rain-water" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Write a function `trap` that calculates how much rainwater can be trapped between bars in a histogram after raining.

Given an array of non-negative integers `height` where each element represents the elevation at that point, compute how much water it can trap.

### Signature

```ts
function trap(height: number[]): number;
```

### Example

```ts
trap([0,1,0,2,1,0,1,3,2,1,2,1]); // 6
trap([4,2,0,3,2,5]); // 9
```

### Explanation

Each bar's trapped water is determined by the **minimum of the highest bars** to its left and right, minus its own height.

For example, in `[0,1,0,2,1,0,1,3,2,1,2,1]`, at index 5 (`height = 0`):

* Left max = 2
* Right max = 3
* Water trapped = `min(2, 3) - 0 = 2`.

The total water trapped is the sum across all indices.

### Constraints

* `n == height.length`
* `0 ≤ n ≤ 10⁵`
* `0 ≤ height[i] ≤ 10⁴`
* The algorithm should run in `O(n)` time and `O(1)` extra space.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,533,javascript&title=533%20-%20Trapping%20Rain%20Water%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A533+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->