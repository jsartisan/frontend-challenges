<!--info-header-start--><h1>jQuery.css <img src="https://img.shields.io/badge/-easy-7aad0c" alt="easy"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/480-jquery-css" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Create a simple DOM wrapper function `$` that supports method chaining like jQuery. The wrapper should enable fluent API for manipulating DOM elements.

### Requirements

1. **`$(selector)`** – selects DOM elements using CSS selectors.
2. **`.css(property, value)`** – sets CSS properties on the selected elements.
3. **Method chaining** – all methods should return the wrapper instance to enable chaining.

### Example

```js
$('#button')
  .css('color', '#fff')
  .css('backgroundColor', '#000')
  .css('fontWeight', 'bold');
```

This should apply all three CSS properties to the element with id "button" in a single fluent chain.

### Signature

```ts
function $(selector: string): {
  css(property: string, value: string): any;
};
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,480,javascript&title=480%20-%20jQuery.css%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A480+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->