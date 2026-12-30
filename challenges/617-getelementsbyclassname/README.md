<!--info-header-start--><h1>getElementsByClassName <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23typescript-999" alt="#typescript"/> <img src="https://img.shields.io/badge/-%23dom-999" alt="#dom"/> <img src="https://img.shields.io/badge/-%23browser--api-999" alt="#browser-api"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/617-getelementsbyclassname" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

`element.getElementsByClassName()` is one of the oldest DOM lookups. It looks simple, but writing it yourself means walking the DOM tree, telling elements apart from text and comment nodes, and getting class-name matching exactly right.

Write a function `getElementsByClassName(root, classNames)` that returns every element **inside** `root` that has all of the given classes.

```ts
// <div id="root">
//   <button class="btn primary">Save</button>
//   <button class="btn">Cancel</button>
//   <div class="card">
//     <button class="primary large btn">Go</button>
//   </div>
// </div>

getElementsByClassName(root, "btn");
// [<button>Save</button>, <button>Cancel</button>, <button>Go</button>]

getElementsByClassName(root, "primary btn");
// [<button>Save</button>, <button>Go</button>]
```

**Rules**

- `root` is an `Element` or a `Document`. Only its descendants are searched; `root` itself is never part of the result.
- `classNames` is a string of one or more class names separated by whitespace (spaces, tabs or newlines, possibly several in a row). An element matches when it has **every** class in the list, in any order.
- Class names match whole names only and are case-sensitive: `item` does not match `item-active`, `items` or `Item`.
- If `classNames` is empty or only whitespace, return an empty array.
- Return a plain array (not a live `HTMLCollection`), with elements in document order (the order a depth-first walk visits them).
- It should work for any element, including SVG elements.
- Don't use `getElementsByClassName`, `querySelector` or `querySelectorAll`; the tests turn them off. Walk the tree yourself.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,617,typescript&title=617%20-%20getElementsByClassName%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A617+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->