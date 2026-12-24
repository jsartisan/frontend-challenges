```css styles.css active
/* Write your styles here */
```

```js index.js hidden
import "./demo.css";
import "./styles.css";
```

```css demo.css hidden
*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  color: #1f2937;
  background: #f8fafc;
}

a {
  color: #1d4ed8;
}

.site-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
  padding: 1rem 1.5rem;
  background: #fff;
  border-bottom: 1px solid #e2e8f0;
}

.logo {
  font-weight: 700;
  font-size: 1.125rem;
  color: #0f172a;
  text-decoration: none;
}

.site-nav ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.search {
  display: flex;
  margin-left: auto;
}

.search input {
  padding: 0.5rem 0.75rem;
  font: inherit;
  border: 1px solid #94a3b8;
  border-radius: 6px 0 0 6px;
}

.search button,
.cart {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  min-width: 44px;
  min-height: 44px;
  font: inherit;
  color: #fff;
  background: #1d4ed8;
  border: 0;
  border-radius: 0 6px 6px 0;
  cursor: pointer;
}

.cart {
  border-radius: 6px;
  padding: 0 0.75rem;
  text-decoration: none;
}

.icon {
  width: 20px;
  height: 20px;
}

main {
  max-width: 720px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.ticker {
  overflow: hidden;
  margin: 0 0 1.5rem;
  padding: 0.5rem 0;
  background: #fef3c7;
  border-radius: 6px;
}

.ticker__track {
  display: inline-block;
  padding-left: 100%;
  white-space: nowrap;
  animation: ticker 18s linear infinite;
}

@keyframes ticker {
  to {
    transform: translateX(-100%);
  }
}

.button {
  display: inline-block;
  padding: 0.75rem 1.25rem;
  color: #fff;
  background: #1d4ed8;
  border-radius: 6px;
  text-decoration: none;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.button:hover {
  background: #1e40af;
  transform: translateY(-2px);
}
```

```html index.html 
<!doctype html>
<html lang="en">
  <head>
    <title>Skip Link and Visually Hidden Text</title>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </head>

  <body>
    <a class="skip-link" href="#main">Skip to main content</a>

    <header class="site-header">
      <a class="logo" href="#">Northwind Books</a>

      <nav class="site-nav" aria-label="Main">
        <ul>
          <li><a href="#">Fiction</a></li>
          <li><a href="#">Non-fiction</a></li>
          <li><a href="#">Children</a></li>
          <li><a href="#">Comics</a></li>
          <li><a href="#">Cookbooks</a></li>
          <li><a href="#">Travel</a></li>
          <li><a href="#">Gift cards</a></li>
        </ul>
      </nav>

      <form class="search" role="search">
        <label class="visually-hidden" for="search-input">Search books</label>
        <input id="search-input" type="search" placeholder="Title, author or ISBN" />
        <button type="submit">
          <svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2" />
            <path d="M13 13l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
          <span class="visually-hidden">Search</span>
        </button>
      </form>

      <a class="cart" href="#">
        <svg class="icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
          <path d="M2 3h2l2 10h10l2-7H6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
          <circle cx="8" cy="17" r="1.5" fill="currentColor" />
          <circle cx="15" cy="17" r="1.5" fill="currentColor" />
        </svg>
        <span class="visually-hidden">Cart,</span>
        <span>3</span>
        <span class="visually-hidden">items</span>
      </a>
    </header>

    <main id="main" tabindex="-1">
      <h1>New this week</h1>

      <p class="ticker">
        <span class="ticker__track">Free delivery on orders over $30 · Author signing on Saturday at 2 pm · Gift wrapping is back for the holidays</span>
      </p>

      <p>Fresh arrivals across every shelf, picked by our booksellers. Browse the full list or search for a title above.</p>

      <a class="button" href="#">Browse new arrivals</a>
    </main>
  </body>
</html>
```


