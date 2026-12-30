<!--info-header-start--><h1>Node Store <img src="https://img.shields.io/badge/-easy-7aad0c" alt="easy"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/483-node-store" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Create a `NodeStore` class that can use DOM elements as keys, similar to how ES6 `Map` works. This is useful for environments that don't support ES6 `Map` or when you need to associate data with DOM nodes.

### Requirements

1. **`set(node, value)`** – stores a value associated with a DOM node.
2. **`get(node)`** – retrieves the value associated with a DOM node.
3. **`has(node)`** – checks if a DOM node exists as a key.

### Constraints

- **Cannot use ES6 `Map`** – must implement your own solution.
- **DOM elements as keys** – leverage the unique characteristics of DOM nodes.
- **Consider time/space complexity** – optimize for performance.

### Example

```js
const store = new NodeStore();
const div = document.createElement('div');

store.set(div, 'hello world');
store.has(div);    // true
store.get(div);    // 'hello world'
store.set(div, 'updated');
store.get(div);    // 'updated'
```

### Key Insight

What makes DOM elements special as keys? They are **object references** that remain stable throughout their lifecycle.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,483,javascript&title=483%20-%20Node%20Store%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A483+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->