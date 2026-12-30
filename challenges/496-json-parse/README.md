<!--info-header-start--><h1>JSON.parse <img src="https://img.shields.io/badge/-hard-de3d37" alt="hard"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/496-json-parse" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement your own version of `JSON.parse()` that converts JSON strings back to JavaScript values. This is the counterpart to `JSON.stringify()` and involves parsing various JSON data types.

### Requirements

1. **Basic types** – `null`, `boolean`, `number`, `string`
2. **Arrays** – handle nested arrays and mixed types
3. **Objects** – handle nested objects with string keys
4. **String parsing** – handle escape sequences, Unicode, quotes
5. **Number parsing** – handle integers, decimals, scientific notation
6. **Whitespace handling** – ignore whitespace between tokens
7. **Error handling** – throw syntax errors for invalid JSON

### Key Behaviors

- **String escape sequences** – `\"`, `\\`, `\/`, `\b`, `\f`, `\n`, `\r`, `\t`, `\uXXXX`
- **Number formats** – `123`, `123.45`, `-123`, `1.23e+4`, `1.23E-4`
- **Array parsing** – `[1, 2, 3]`, `["a", "b", "c"]`, `[1, [2, 3]]`
- **Object parsing** – `{"key": "value"}`, nested objects
- **Whitespace** – ignore spaces, tabs, newlines between tokens
- **Error cases** – malformed JSON, trailing commas, invalid escapes

### Example

```js
parse('{"name": "John", "age": 30}');
// { name: "John", age: 30 }

parse('[1, 2, [3, 4]]');
// [1, 2, [3, 4]]

parse('"Hello\\nWorld"');
// "Hello\nWorld"

parse('123.45e-2');
// 1.2345

parse('{"a": true, "b": null}');
// { a: true, b: null }
```

### Signature

```ts
function parse(json: string): any;
```

### Constraints

- **Cannot use native `JSON.parse()`** – must implement from scratch
- **Handle escape sequences** – properly decode string escapes
- **Validate JSON syntax** – throw errors for invalid input


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,496,javascript&title=496%20-%20JSON.parse%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A496+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->