<!--info-header-start--><h1>Storage with Expiration <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23typescript-999" alt="#typescript"/> <img src="https://img.shields.io/badge/-%23browser--api-999" alt="#browser-api"/> <img src="https://img.shields.io/badge/-%23storage-999" alt="#storage"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/606-storage-with-expiration" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

`localStorage` keeps data forever. That is a problem for things that should go stale, like a cached API response, a one-time code or a "dismissed this banner today" flag. Cookies have `Max-Age`, but `localStorage` has nothing like it.

Write a function `createExpiringStorage(storage, options)` that wraps any `Storage`-like object (for example `window.localStorage` or `window.sessionStorage`) and adds expiry on top of it.

```ts
const cache = createExpiringStorage(window.localStorage, { prefix: "cache:" });

cache.set("user", { id: 7, name: "Ada" }, 60_000); // keep for one minute
cache.get("user"); // { id: 7, name: "Ada" }

// ...a minute later
cache.get("user"); // null, and the entry is gone from localStorage
```

**Options**

- `prefix` (default `""`): every key is stored in the underlying storage as `prefix + key`.
- `now` (default: the current time from `Date.now()`): a function that returns the current time in milliseconds. Tests use it to move time forward.

**Methods**

- `set(key, value, maxAge?)` stores any JSON-serializable `value`. With `maxAge` (in ms) the value expires once `maxAge` ms have passed. Without it the value never expires. A `maxAge` of `0` or less removes the key instead of storing it. Setting a key again replaces both the value and its expiry.
- `get(key)` returns the stored value, or `null` if the key is missing or expired. An expired entry is removed from the underlying storage when it is read. If the raw string under that key wasn't written by your wrapper (for example plain text or broken JSON), return `null` instead of throwing.
- `remove(key)` deletes one key.
- `clear()` deletes every key under the prefix and leaves other keys in the storage alone.
- `prune()` deletes every expired entry under the prefix and returns how many it deleted.

How you encode the value and its expiry time inside the stored string is up to you.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,606,typescript&title=606%20-%20Storage%20with%20Expiration%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A606+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->