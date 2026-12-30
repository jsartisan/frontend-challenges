<!--info-header-start--><h1>Snake to CamelCase <img src="https://img.shields.io/badge/-easy-7aad0c" alt="easy"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/439-snake-to-camelcase" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a utility function that converts a `snake_case` string into `camelCase`.

### Requirements

```ts
function snakeToCamel(input: string): string
```

* Replace each underscore (`_`) followed by a character with the **uppercase** version of that character.
* Remove all underscores.
* Preserve all other characters (including digits).
* Leading or trailing underscores should be ignored (not produce uppercase).
* If the input is already in `camelCase`, return it unchanged.
* An empty string should return an empty string.

### Examples

| Input             | Output        |
|-------------------|---------------|
| `"hello_world"`   | `"helloWorld"`|
| `"convert_me_now"`| `"convertMeNow"`|
| `"_private_var"`  | `"privateVar"`|
| `"alreadyCamel"`  | `"alreadyCamel"`|


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,439,typescript&title=439%20-%20Snake%20to%20CamelCase%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A439+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->