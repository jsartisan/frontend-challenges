<!--info-header-start--><h1>Event Delegation <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23typescript-999" alt="#typescript"/> <img src="https://img.shields.io/badge/-%23dom-999" alt="#dom"/> <img src="https://img.shields.io/badge/-%23browser--api-999" alt="#browser-api"/> <img src="https://img.shields.io/badge/-%23events-999" alt="#events"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/688-event-delegation" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

A list with 1,000 rows does not need 1,000 click listeners. Events bubble up from the element that was clicked through all of its ancestors, so a single listener on a shared parent can see every click and work out which row it came from. This pattern is called **event delegation**, and it also works for rows that are added after the listener was set up.

Write a `delegate` function that sets up one listener on `root` and calls `handler` whenever the event came from an element inside `root` that matches `selector`.

```ts
const list = document.querySelector("#todo-list")!;

const off = delegate(list, "click", "li.todo", function (event, item) {
  // `item` (and `this`) is the <li class="todo"> that was clicked,
  // even when the click landed on a <span> or <b> inside it.
  item.classList.toggle("done");
});

// Rows added later are handled too, without adding listeners.
list.insertAdjacentHTML("beforeend", `<li class="todo"><span>Buy milk</span></li>`);

off(); // stop listening
```

**Requirements**

- Add exactly one listener to `root` for `eventType`, whatever the number of matching elements.
- Start at `event.target` and walk up through its ancestors until you reach `root`. Call `handler` once for every element on that path that matches `selector`, innermost first.
- Call the handler with `this` set to the matched element, and the arguments `(event, matchedElement)`.
- `root` itself and elements above it never count as a match, even if they match `selector`. Events from outside `root` are ignored.
- If the event target is a text node, start from its parent element.
- If a handler calls `event.stopPropagation()`, do not call the handler for the outer matches.
- `options.capture` (default `false`) is passed on to `addEventListener`. This lets you delegate events that do not bubble, such as `focus` and `blur`.
- `root` can be an element or the `document`.
- Return a function that removes the listener. Calling it more than once is safe.

**Follow-up:** which common events do not bubble, and what are their bubbling alternatives? Why is `capture` enough to delegate them anyway?


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,688,typescript&title=688%20-%20Event%20Delegation%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A688+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->