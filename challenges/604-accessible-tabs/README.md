<!--info-header-start--><h1>Accessible Tabs <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23accessibility-999" alt="#accessibility"/> <img src="https://img.shields.io/badge/-%23dom-999" alt="#dom"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/604-accessible-tabs" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

A tabs widget looks simple, but a row of buttons that toggles some `div`s is invisible to screen reader users and awkward for keyboard users. The [WAI-ARIA tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) describes how it should behave.

Write a function `createTabs(root)` that takes the markup below and turns it into an accessible tabs widget.

```html
<div id="settings">
  <div data-tablist aria-label="Settings">
    <button data-tab="profile">Profile</button>
    <button data-tab="billing">Billing</button>
    <button data-tab="team" disabled>Team</button>
    <button data-tab="alerts">Alerts</button>
  </div>
  <div data-panel="profile">Your name and avatar</div>
  <div data-panel="billing">Your plan and invoices</div>
  <div data-panel="team">Invite people</div>
  <div data-panel="alerts">Email and push settings</div>
</div>
```

A tab and its panel share the same key (`data-tab="billing"` goes with `data-panel="billing"`).

**Roles and relationships**

- `[data-tablist]` gets `role="tablist"`.
- Every `[data-tab]` gets `role="tab"` and `aria-controls` pointing at its panel's id.
- Every `[data-panel]` gets `role="tabpanel"`, `tabindex="0"` and `aria-labelledby` pointing at its tab's id.
- If a tab or panel has no id, give it `<key>-tab` or `<key>-panel`. Keep ids that already exist.

**Selection**

- Exactly one tab is selected. It has `aria-selected="true"` and `tabindex="0"`. Every other tab has `aria-selected="false"` and `tabindex="-1"`, so <kbd>Tab</kbd> lands only on the selected tab.
- Only the selected tab's panel is visible. Hide the others with the `hidden` attribute.
- On start, select the tab that already has `aria-selected="true"` in the markup. If none does, select the first enabled tab.
- Clicking an enabled tab selects it.

**Keyboard** (when a tab has focus)

- <kbd>ArrowRight</kbd> / <kbd>ArrowLeft</kbd> move focus to the next / previous tab and select it, wrapping around at the ends.
- <kbd>Home</kbd> / <kbd>End</kbd> move to the first / last tab.
- Disabled tabs are skipped.
- Call `preventDefault()` for the keys you handle, and leave every other key alone.

`createTabs` returns a function that removes every listener it added.

```js
const destroy = createTabs(document.getElementById("settings"));

// "Profile" is selected, its panel is visible.
// Focus "Billing" and press ArrowRight: focus jumps over "Team" to "Alerts".
// Press ArrowRight again: focus wraps back to "Profile".

destroy(); // clicks and key presses do nothing now
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,604,javascript&title=604%20-%20Accessible%20Tabs%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A604+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->