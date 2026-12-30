<!--info-header-start--><h1>Storage with LRU Eviction <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23typescript-999" alt="#typescript"/> <img src="https://img.shields.io/badge/-%23browser--api-999" alt="#browser-api"/> <img src="https://img.shields.io/badge/-%23storage-999" alt="#storage"/> <img src="https://img.shields.io/badge/-%23cache-999" alt="#cache"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/724-storage-with-lru-eviction" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

`localStorage` is small (about 5 MB per origin in most browsers) and when it is full, `setItem` throws a `QuotaExceededError` instead of making room. If you use it as a cache for API responses, drafts or images, sooner or later a write fails and the app has to decide what to throw away. A sensible answer is to drop whatever was used least recently.

Write `createLRUStorage(storage, options)` that wraps a `Storage`-like object and evicts the least recently used entries when the browser runs out of space, or when a cap on the number of entries is reached.

```ts
const cache = createLRUStorage(window.localStorage, { prefix: "img:", maxEntries: 50 });

cache.setItem("avatar-7", dataUrl);   // [] (nothing had to go)
cache.getItem("avatar-7");            // dataUrl, and "avatar-7" becomes the most recent

// later, when localStorage is full:
cache.setItem("banner", bigDataUrl);  // ["avatar-3", "avatar-1"], the oldest entries it dropped to make room
cache.keys();                         // least recently used first, "banner" last
```

**Options**

- `prefix` (default `""`): each key is stored as `prefix + key`. The wrapper owns only the keys that start with the prefix and must never read, evict or delete any other key in the storage.
- `maxEntries` (default: no limit): the most keys the wrapper keeps. After a successful write, evict the least recently used keys until there are at most `maxEntries`.

**Methods**

- `getItem(key)` returns the stored string, or `null`. A hit makes `key` the most recently used. A miss changes nothing, and if the key was removed from the storage behind the wrapper's back, the wrapper forgets it.
- `setItem(key, value)` writes the string and makes `key` the most recently used. It returns the keys (without the prefix) it evicted during this call, oldest first.
  - If the underlying `setItem` throws a quota error, evict the least recently used key and try again, until the write succeeds.
  - Never evict the key being written. If there is nothing left to evict, rethrow the original error. Entries evicted along the way stay evicted.
  - Treat an error as a quota error when its `name` is `"QuotaExceededError"` or `"NS_ERROR_DOM_QUOTA_REACHED"` (older Firefox), or its `code` is `22`. Rethrow any other error right away, without evicting anything.
- `removeItem(key)` deletes one key.
- `clear()` deletes every key under the prefix and leaves the rest of the storage alone.
- `keys()` returns the tracked keys (without the prefix) from least to most recently used.

**Existing data**

The storage may already hold keys from an earlier page load. When the wrapper is created, it adopts every key that starts with the prefix as the least recently used ones, in the order `storage.key(0)`, `storage.key(1)`, and so on. Recency only has to be tracked in memory for the lifetime of the wrapper.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,724,typescript&title=724%20-%20Storage%20with%20LRU%20Eviction%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A724+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->