<!--info-header-start--><h1>Implement atob() <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23typescript-999" alt="#typescript"/> <img src="https://img.shields.io/badge/-%23browser--api-999" alt="#browser-api"/> <img src="https://img.shields.io/badge/-%23encoding-999" alt="#encoding"/> <img src="https://img.shields.io/badge/-%23polyfill-999" alt="#polyfill"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/638-implement-atob" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Browsers ship `atob()` to turn a base64 string back into the raw bytes it encodes. Write your own version, `myAtob(encoded)`, without calling the built-in `atob`, `Buffer`, or any other decoding helper.

Base64 uses 64 characters (`A-Z`, `a-z`, `0-9`, `+`, `/`), each standing for 6 bits. Every 4 characters carry 3 bytes. The result is a "binary string": one character per byte, so every character code is between 0 and 255.

```ts
myAtob("SGVsbG8=");   // "Hello"
myAtob("YWJj");       // "abc"
myAtob("YQ");         // "a"      (padding can be left out)
myAtob(" YW\nJj ");   // "abc"    (whitespace is ignored)
myAtob("/w==");       // "\xff"   (a single byte with value 255)
myAtob("Y");          // throws
myAtob("YW-j");       // throws   ("-" is not in the alphabet)
```

**Rules**

Follow the same forgiving rules browsers use:

1. Remove every ASCII whitespace character (space, tab, `\n`, `\r`, `\f`) from the input.
2. If the length is now a multiple of 4, drop one or two `=` from the end, if present.
3. If the length now leaves a remainder of 1 when divided by 4, throw.
4. If any character left is not in the base64 alphabet (this includes any `=` that is still there), throw.
5. Decode the characters 6 bits at a time. Each time you have 8 bits, emit one byte. Any bits left over at the end (fewer than 8) are thrown away.

Throw an `Error` for invalid input. Return an empty string for an empty input.

**Follow-up:** can you decode it without building an intermediate string of bits?


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,638,typescript&title=638%20-%20Implement%20atob()%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A638+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->