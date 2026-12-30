<!--info-header-start--><h1>Combine Abort Signals <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23typescript-999" alt="#typescript"/> <img src="https://img.shields.io/badge/-%23browser--api-999" alt="#browser-api"/> <img src="https://img.shields.io/badge/-%23abort--controller-999" alt="#abort-controller"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/734-combine-abort-signals" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Real requests usually have more than one reason to stop. A search box wants to cancel the old request when the user types again, the page wants to cancel everything when the user navigates away, and you also want a hard time limit so a slow server can't hang the UI. `fetch` only takes one `signal`, so you need a way to merge several signals into one.

Modern browsers ship `AbortSignal.any()` and `AbortSignal.timeout()` for this, but older ones don't. Write your own versions, without using either of them.

```ts
const pageController = new AbortController();
const searchController = new AbortController();

const signal = anySignal([
  pageController.signal,
  searchController.signal,
  timeoutSignal(5000),
]);

fetch("/api/search?q=shoes", { signal });

searchController.abort("new query");
signal.aborted; // true
signal.reason;  // "new query"
```

**`anySignal(signals)`**

- Returns a new `AbortSignal` (not one of the inputs) that aborts as soon as any input aborts, with that input's `reason`.
- Later aborts of other inputs change nothing: the reason stays the first one, and the abort event fires only once.
- If an input is already aborted when you call it, return a signal that is already aborted, with the reason of the first aborted input in list order. Don't add any listeners in that case.
- `null` and `undefined` entries are skipped, so you can pass an optional signal straight through. An empty list gives a signal that never aborts.
- Once the combined signal aborts, call `removeEventListener` to detach from every input, so long-lived signals (like a page-level one) don't keep collecting listeners.
- The result can be passed to `anySignal` again.

**`timeoutSignal(ms)`**

- Returns a new `AbortSignal` that aborts after `ms` milliseconds.
- Its `reason` is a `DOMException` whose `name` is `"TimeoutError"`.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,734,typescript&title=734%20-%20Combine%20Abort%20Signals%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A734+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->