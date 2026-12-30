<!--info-header-start--><h1>Latest Only <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/> <img src="https://img.shields.io/badge/-%23abortcontroller-999" alt="#abortcontroller"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/690-latest-only" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

A search box sends a request on every keystroke. Type "sho" quickly and three requests leave: `s`, `sh` and `sho`. The network does not promise to answer them in order, so the reply for `s` can arrive last and overwrite the results for `sho`. The user typed "sho" but sees results for "s". The fix is to care only about the newest call: cancel everything older and make sure an old answer can never win.

Write `latestOnly(fn)`. It wraps an async function and returns a new function with the same arguments. Every call starts `fn` right away and gives it a fresh `AbortSignal` as the first argument, followed by the caller's arguments. Starting a new call aborts the previous one if it is still pending.

```ts
const search = latestOnly((signal: AbortSignal, query: string) =>
  fetch(`/api/search?q=${query}`, { signal }).then((res) => res.json()),
);

search("s"); // rejects with an AbortError once "sh" starts
search("sh"); // rejects with an AbortError once "sho" starts
search("sho").then(showResults); // the only call that can resolve
```

The returned function also has a `cancel()` method for when the user clears the box or leaves the page:

```ts
const pending = search("shoes");
search.cancel(); // aborts the request, pending rejects with an AbortError
```

**Requirements**

- Call `fn(signal, ...args)` synchronously inside the wrapped call, with a new `AbortSignal` for every call.
- The wrapped function always returns a promise. If `fn` returns a plain value, resolve with it. If `fn` throws synchronously, return a rejected promise instead of throwing.
- When a new call starts while the previous one is still pending, abort the previous call's signal and reject its promise straight away with an error whose `name` is `"AbortError"` (for example `new DOMException("Superseded by a newer call", "AbortError")`). Use that same error as the abort reason, so `signal.reason` is the error the caller sees.
- A superseded call must stay rejected even if `fn` ignores the signal and resolves or rejects later. Whatever `fn` does after that is ignored.
- The newest call settles with exactly what `fn` resolves or rejects with.
- A call that has already settled is never aborted by a later call.
- `cancel()` aborts the pending call the same way, with an `AbortError`. It does nothing when no call is pending, and the wrapped function keeps working afterwards.
- Each wrapped function tracks its own latest call.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,690,typescript&title=690%20-%20Latest%20Only%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A690+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->