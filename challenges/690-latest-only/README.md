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
