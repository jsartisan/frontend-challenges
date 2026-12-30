<!--info-header-start--><h1>JSON.stringify <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/491-json-stringify" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement your own version of `JSON.stringify()` that converts JavaScript values to JSON strings. This is a complex function that handles many edge cases and data types.

### Requirements

1. **Basic types** – `null`, `boolean`, `number`, `string`
2. **Arrays** – handle nested arrays and mixed types
3. **Objects** – handle nested objects, enumerable properties
4. **Special values** – `undefined`, `Symbol`, `Function`, `Date`, `RegExp`
5. **Circular references** – detect and handle circular object references
6. **Edge cases** – `NaN`, `Infinity`, `-Infinity`, empty objects/arrays

### Key Behaviors

- **`undefined`** – omitted from objects, converted to `null` in arrays
- **`Symbol`** – omitted from objects, converted to `null` in arrays  
- **`Function`** – omitted from objects, converted to `null` in arrays
- **`Date`** – converted to ISO string
- **`RegExp`** – converted to empty object `{}`
- **`NaN`, `Infinity`** – converted to `null`
- **Circular references** – throw `TypeError` or handle gracefully

### Example

```js
stringify({ a: 1, b: [2, 3], c: { d: 4 } });
// '{"a":1,"b":[2,3],"c":{"d":4}}'

stringify({ a: undefined, b: Symbol(), c: function() {} });
// '{}'

stringify([1, undefined, Symbol(), function() {}]);
// '[1,null,null,null]'

stringify(new Date('2023-01-01'));
// '"2023-01-01T00:00:00.000Z"'

// Circular reference
const obj = { a: 1 };
obj.self = obj;
stringify(obj); // Should handle gracefully
```

### Signature

```ts
function stringify(value: any): string;
```

### Constraints

- **Cannot use native `JSON.stringify()`** – must implement from scratch
- **Handle circular references** – detect infinite loops
- **Follow JSON specification** – match standard behavior as closely as possible


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,491,javascript&title=491%20-%20JSON.stringify%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A491+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->