<!--info-header-start--><h1>Detect Data Type <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/489-detect-data-type" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Create a function that accurately detects the data type of any JavaScript value. This includes both primitive types and complex object types.

### Requirements

1. **Basic types** – `number`, `string`, `boolean`, `undefined`, `null`, `symbol`, `bigint`
2. **Complex types** – `array`, `arraybuffer`, `map`, `set`, `date`, `function`, `object`
3. **Lowercase output** – return type names in lowercase
4. **Edge cases** – handle `null` vs `object`, arrays vs objects, etc.

### Examples

```js
detectType(1);                    // 'number'
detectType('hello');              // 'string'
detectType(true);                 // 'boolean'
detectType(undefined);            // 'undefined'
detectType(null);                 // 'null'
detectType(Symbol('test'));       // 'symbol'
detectType(123n);                 // 'bigint'

detectType([]);                   // 'array'
detectType(new Map());            // 'map'
detectType(new Set());            // 'set'
detectType(new Date());           // 'date'
detectType(() => {});             // 'function'
detectType(new ArrayBuffer());    // 'arraybuffer'
detectType({});                   // 'object'
```

### Signature

```ts
function detectType(value: any): string;
```

### Key Challenges

- **`null` detection** – `typeof null === 'object'` is a JavaScript quirk
- **Array vs Object** – distinguish between arrays and plain objects
- **Built-in objects** – detect specific constructor types like `Map`, `Set`, `Date`


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,489,javascript&title=489%20-%20Detect%20Data%20Type%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A489+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->