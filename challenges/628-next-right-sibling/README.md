<!--info-header-start--><h1>Next Right Sibling <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23typescript-999" alt="#typescript"/> <img src="https://img.shields.io/badge/-%23dom-999" alt="#dom"/> <img src="https://img.shields.io/badge/-%23browser--api-999" alt="#browser-api"/> <img src="https://img.shields.io/badge/-%23bfs-999" alt="#bfs"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/628-next-right-sibling" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

`element.nextElementSibling` only looks at children of the same parent. Sometimes you want the element that sits **directly to the right** of another one on the same level of the tree, even if it lives under a different parent (a "cousin").

Write a function `nextRightSibling(root, target)` that returns the element immediately to the right of `target` on the same depth of the tree rooted at `root`, or `null` if there is none.

```ts
// <div id="root">
//   <section>
//     <h2 id="a"></h2>
//     <p id="b"></p>
//   </section>
//   <aside></aside>
//   <section>
//     <img id="c" />
//   </section>
// </div>

nextRightSibling(root, a); // <p id="b">       (a plain sibling)
nextRightSibling(root, b); // <img id="c">     (a cousin; the empty <aside> has nothing on this level)
nextRightSibling(root, c); // null             (c is the last element on its level)
```

Think of the tree as rows: row 0 is `root`, row 1 is its children, row 2 is its grandchildren, and so on, each row read left to right in document order. The answer is the element that comes right after `target` in its row.

**Rules**

- Only elements count. Text and comment nodes are ignored.
- Depth is measured from `root`, not from the document. Elements outside `root` never appear in the answer.
- Never return an element from a different level: not an ancestor's sibling, not a deeper descendant.
- Return `null` when `target` is `root`, when `target` is not inside `root`, or when `target` is the last element on its level.
- It should work for any element, including SVG elements.

**Follow-up:** can you do it in a single pass over the tree, visiting each element at most once?


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,628,typescript&title=628%20-%20Next%20Right%20Sibling%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A628+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->