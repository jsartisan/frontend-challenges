<!--info-header-start--><h1>Find Corresponding Node <img src="https://img.shields.io/badge/-easy-7aad0c" alt="easy"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/486-find-corresponding-node" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Given two identical DOM trees **A** and **B**, and an element **a** in tree **A**, find the corresponding element **b** in tree **B** that has the same relative position.

### Requirements

- **Same structure** – both DOM trees have identical structure.
- **Relative position** – elements at the same path from root should correspond.
- **Multiple approaches** – solve recursively, iteratively, and using DOM APIs.

### Example

```html
<!-- Tree A -->
<div id="rootA">
  <div class="container">
    <p class="text">Hello</p>
    <span class="highlight">World</span>
  </div>
</div>

<!-- Tree B -->
<div id="rootB">
  <div class="container">
    <p class="text">Goodbye</p>
    <span class="highlight">Universe</span>
  </div>
</div>
```

If `a` is the `<p class="text">` element in tree A, then `b` should be the `<p class="text">` element in tree B.

### Signature

```ts
function findCorrespondingNode(rootA: Node, rootB: Node, target: Node): Node | null;
```

### Follow-up Questions

1. **Recursive vs Iterative** – Can you solve this both ways?
2. **DOM API optimization** – Are there special DOM APIs for better performance?
3. **Time complexity** – What's the time cost for each approach?


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,486,javascript&title=486%20-%20Find%20Corresponding%20Node%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A486+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->