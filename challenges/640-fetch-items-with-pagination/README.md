<!--info-header-start--><h1>Fetch Items with Pagination <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/> <img src="https://img.shields.io/badge/-%23pagination-999" alt="#pagination"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/640-fetch-items-with-pagination" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Most list APIs never hand you everything at once. You ask for a page, you get some items plus a cursor, and you pass that cursor back to get the next page. A feed that wants to show "the first 25 posts" has to keep asking until it has 25, or until the server says there is nothing left.

You are given a function `fetchPage(cursor?)` that returns a promise of one page:

```ts
type Page<T> = {
  items: T[];
  nextCursor: string | null; // null means this was the last page
};
```

Write `fetchItems(fetchPage, amount)` that resolves with the first `amount` items of the whole list, in order.

- The first request is made with no cursor (`fetchPage(undefined)`). Each later request uses the `nextCursor` from the page before it.
- Pages must be requested one at a time, since each one needs the cursor from the previous response.
- Stop as soon as you have `amount` items. Do not request a page you do not need, and trim extra items from the last page.
- If the list ends (`nextCursor` is `null`) before you reach `amount`, resolve with every item you got.
- A page can be empty and still have a `nextCursor`. Keep going in that case.
- If `amount` is `0` or less, resolve with `[]` without calling `fetchPage`.
- If any request rejects, `fetchItems` rejects with that same error.
- Do not change the `items` arrays returned by `fetchPage`.

```ts
// Pages on the server: [1, 2] -> [3, 4] -> [5, 6]

await fetchItems(fetchPage, 3);  // [1, 2, 3]       2 requests
await fetchItems(fetchPage, 4);  // [1, 2, 3, 4]    2 requests, the third page is never asked for
await fetchItems(fetchPage, 10); // [1, 2, 3, 4, 5, 6]
await fetchItems(fetchPage, 0);  // []              no requests
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,640,typescript&title=640%20-%20Fetch%20Items%20with%20Pagination%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A640+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->