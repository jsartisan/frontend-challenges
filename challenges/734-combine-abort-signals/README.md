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
