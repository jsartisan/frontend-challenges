<!--info-header-start--><h1>Decode Message <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/465-decode-message" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Given a 2-D matrix of single-character strings, traverse it in a "diagonal zig-zag to the right" pattern and return the collected characters as a string.

Traversal rules (starting at the top-left corner):

1. Begin moving **down-right** (`row + 1, col + 1`).
2. When you can no longer move down-right (hit last row or last column), switch direction to **up-right** (`row − 1, col + 1`).
3. When you can no longer move up-right, switch back to down-right.
4. Repeat steps 2–3 while at least one of the two moves is still possible.
5. Stop when you cannot move either down-right or up-right from your current cell.

The characters visited in order form the decoded message.

If no characters are collected (e.g. empty matrix), return an empty string.

### Example

Input matrix
```
I B C A L K A
D R F C A E A
G H O E L A D
```
Traversal path: `I → R → O → C → L → E → D`  
Output string: `IROCLED`


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,465,javascript&title=465%20-%20Decode%20Message%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A465+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->