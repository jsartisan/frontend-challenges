<!--info-header-start--><h1>Object.assign() <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/506-object-assign" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement your own version of `Object.assign()` that copies enumerable own properties from source objects to a target object. This is a fundamental JavaScript utility that powers the object spread operator under the hood.

### Requirements

1. **Property copying** – Copy all enumerable own properties from sources to target
2. **Multiple sources** – Support variadic arguments with multiple source objects
3. **Property overwriting** – Later sources should override earlier properties
4. **Return target** – Return the modified target object (same reference)
5. **Edge case handling** – Handle `null`, `undefined`, and primitive sources gracefully

### Key Behaviors

- **Enumerable properties only** – Skip non-enumerable and inherited properties
- **Symbol properties** – Copy symbol-keyed properties when enumerable
- **Primitive sources** – Ignore `null`, `undefined`, strings, numbers, booleans
- **Property precedence** – Later sources override earlier ones
- **Reference preservation** – Return the same target object reference

### Example

```js
const target = { a: 1 };
const source1 = { b: 2, c: 3 };
const source2 = { c: 4, d: 5 };

objectAssign(target, source1, source2);
// target is now { a: 1, b: 2, c: 4, d: 5 }
// Returns the same target object

objectAssign({}, { a: 1 }, null, undefined, { b: 2 });
// Returns { a: 1, b: 2 }

// Symbol properties
const symbol = Symbol('key');
objectAssign({}, { [symbol]: 'value', regular: 'prop' });
// Returns { regular: 'prop', [Symbol(key)]: 'value' }
```

### Key Challenge

The function must properly iterate over enumerable own properties while handling edge cases like primitive sources and maintaining the correct property precedence order.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,506,javascript&title=506%20-%20Object.assign()%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A506+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->