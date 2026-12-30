`document.cookie` is one of the strangest APIs in the browser. It looks like a plain string property, but it isn't: assigning to it adds or updates **one** cookie, and reading it gives back every cookie the current page can see, joined into one string.

```js
document.cookie = "theme=dark";
document.cookie = "lang=en; max-age=3600";
document.cookie; // "theme=dark; lang=en"
```

Build a `CookieJar` class that behaves like a small `document.cookie`. It keeps cookies in memory and uses `Date.now()` as the current time.

```ts
const jar = new CookieJar("/docs/intro");

jar.cookie = "theme=dark";
jar.cookie = "session=abc123; Max-Age=1800";
jar.cookie = "tab=api; path=/docs";
jar.cookie = "admin=1; path=/admin";

jar.cookie; // "tab=api; theme=dark; session=abc123"

jar.cookie = "theme=; max-age=0"; // delete
jar.cookie; // "tab=api; session=abc123"
```

**Setting `jar.cookie = "<name>=<value>; <attribute>; ..."`**

- The part before the first `;` is the cookie. Split it on the **first** `=` only, and trim spaces around the name and the value. The value may be empty (`"flag="`).
- Ignore the whole input if it has no `=` or the name is empty.
- Names are case-sensitive. A cookie is identified by its name **and** its path: setting the same name and path again replaces the value and expiry, but the cookie keeps its original place in the order.
- Attributes are separated by `;`. Their names are case-insensitive, and spaces around names and values are ignored. Support these three and ignore everything else (`Secure`, `SameSite`, `Domain`, ...):
  - `Max-Age=<seconds>`: the cookie expires that many seconds from now. Only whole numbers (optionally negative) count; anything else is ignored.
  - `Expires=<date>`: an absolute expiry date, parsed with `Date.parse`. Invalid dates are ignored.
  - `Path=<path>`: the path the cookie belongs to. It must start with `/`; otherwise, and when missing, the path is `/`.
- If both `Max-Age` and `Expires` are given, `Max-Age` wins, whatever their order.
- A cookie with neither lives forever (a "session cookie" that never ends in this exercise).
- If the expiry is now or earlier (`max-age=0`, a negative `max-age`, or an `expires` date in the past), delete the existing cookie with that name and path, and store nothing.

**Reading `jar.cookie`**

- Return `"name=value"` pairs joined with `"; "`, or `""` when there are none.
- Skip cookies whose expiry time has been reached.
- Only include cookies whose path matches `jar.path` (the page's path, set in the constructor and changeable later). A cookie path matches when it equals the page path, or when it is a prefix of the page path that ends at a `/` boundary: `/docs` matches `/docs` and `/docs/intro`, but not `/docsearch`. `/` matches every page.
- Order: cookies with longer paths first. Cookies with the same path length keep the order they were first created in.

Each jar has its own cookies.

_Idea credit: BFE.dev's "create your own Cookie" problem. The statement, examples and tests here are original._
