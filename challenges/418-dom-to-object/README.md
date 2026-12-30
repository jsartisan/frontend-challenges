<!--info-header-start--><h1>DOM to Object <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23dom-999" alt="#dom"/> <img src="https://img.shields.io/badge/-%23parsing-999" alt="#parsing"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/418-dom-to-object" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Write a function that takes a **DOM node** as input and converts it into a plain **JavaScript object**.

The returned object must include:

* `type`: the node’s tag name for element nodes (e.g. `"DIV"`, `"SPAN"`) or `#text` for text nodes.
* `attributes`: an object of attribute key-value pairs (empty object for nodes without attributes).
* `children`: an array of recursively converted child nodes (empty array if none).
* For text nodes, include a `value` field containing the text content.

### Example

Given the HTML:

```html
<div id="root" class="main">
  <span>Hello</span>
  <p>World</p>
</div>
```

Calling `domToObject(document.getElementById('root'))` should return:

```js
{
  type: "DIV",
  attributes: { id: "root", class: "main" },
  children: [
    {
      type: "SPAN",
      attributes: {},
      children: [
        { type: "#text", value: "Hello", attributes: {}, children: [] }
      ]
    },
    {
      type: "P",
      attributes: {},
      children: [
        { type: "#text", value: "World", attributes: {}, children: [] }
      ]
    }
  ]
}
```

### Constraints

* Input will always be a valid DOM node.
* Should handle elements, attributes, and text nodes.
* Ignore comment nodes for simplicity.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,418,javascript&title=418%20-%20DOM%20to%20Object%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A418+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->