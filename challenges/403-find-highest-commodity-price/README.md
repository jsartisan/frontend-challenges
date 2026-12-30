<!--info-header-start--><h1>find-highest-commodity-price <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23array-999" alt="#array"/> <img src="https://img.shields.io/badge/-%23algorithm-999" alt="#algorithm"/> <img src="https://img.shields.io/badge/-%23search-999" alt="#search"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/403-find-highest-commodity-price" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

You are given a list of commodity price records, where each record contains:

* `commodity` (string) → name of the commodity
* `price` (number) → price of the commodity
* `timestamp` (number) → UNIX timestamp when the price was recorded

Your task is to implement a function that finds the **highest price of a given commodity up to a specified timestamp**.

### Example

```javascript
const records = [
  { commodity: "gold", price: 100, timestamp: 1 },
  { commodity: "gold", price: 120, timestamp: 3 },
  { commodity: "silver", price: 50, timestamp: 2 },
  { commodity: "gold", price: 90, timestamp: 5 },
];

findHighestPrice(records, "gold", 3);
// Expected output: 120

findHighestPrice(records, "gold", 1);
// Expected output: 100

findHighestPrice(records, "silver", 3);
// Expected output: 50

findHighestPrice(records, "silver", 1);
// Expected output: null (no records available before timestamp 1)
```

### Requirements

* If no record exists for the commodity before or at the given timestamp, return `null`.
* The function should handle multiple commodities.
* Timestamps are guaranteed to be positive integers.
* Records may not be sorted by timestamp.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,403,javascript&title=403%20-%20find-highest-commodity-price%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A403+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->