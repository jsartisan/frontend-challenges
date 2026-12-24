Some content on a page is meant for screen reader users only: the label of an icon button, a word that gives a badge its meaning, or a form label that the design shows as placeholder text. Hiding it with `display: none` or `visibility: hidden` removes it from the accessibility tree as well, so screen readers never announce it. Keyboard users have a related problem: on every page they must Tab through the whole header before they reach the content, unless the page gives them a skip link.

You are given the header and first section of a bookshop page. The markup is already accessible: the icon buttons have `.visually-hidden` text, the search field has a `.visually-hidden` label, and the first element in the body is a `.skip-link` that points to `<main id="main" tabindex="-1">`. Write only CSS in `styles.css` (no JavaScript, and no changes to the HTML) so that the page meets these requirements.

**Visually hidden text**

- Every `.visually-hidden` element is invisible on screen but stays in the accessibility tree, so the search button is still named "Search", the field is named "Search books" and the cart link is named "Cart, 3 items".
- Don't use `display: none`, `visibility: hidden`, `opacity: 0` alone, or `font-size: 0`. The rendered box of each element is at most `1px` by `1px`, its content is clipped, and it is taken out of the normal flow so that it doesn't push the icons around.
- The hidden text doesn't wrap (`white-space: nowrap`), because some screen readers read the words of a squeezed, wrapped line as one word.

**Skip link**

- The skip link stays the first stop in the tab order. While it doesn't have focus, it is hidden the same way as `.visually-hidden` text, so it is still focusable.
- When it gets focus, it appears in the top-left corner of the viewport (no more than `16px` from the top and left edges), is at least `44px` tall, and is drawn above the header so nothing covers it.
- Activating it moves focus to `main`, which the browser already does. After that, the skip link is hidden again.

**Focus indicators**

- Links, buttons, the search field and the skip link show a focus ring when they are focused with the keyboard: an outline at least `2px` wide with an `outline-offset` of at least `2px`.
- Use `:focus-visible`, so that a link or button that is clicked with the mouse doesn't show the ring.

**Reduced motion**

- The announcement ticker scrolls and the page scrolls smoothly to in-page targets. Keep that by default.
- When the user has asked for reduced motion (`prefers-reduced-motion: reduce`), the ticker stops moving and its text stays readable, scrolling is instant (`scroll-behavior: auto`), and the "Browse new arrivals" button doesn't animate on hover.

```text
after the first Tab

┌───────────────────────┐
│ Skip to main content  │ ← focused, on top, top-left
└───────────────────────┘ ooks   Fiction  Non-fiction ...  [ search ][🔍] [🛒 3]
```

The colors, layout and the ticker animation are already provided in a hidden stylesheet, so you can focus on hiding, revealing and focus styles.
