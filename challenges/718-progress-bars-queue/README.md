<!--info-header-start--><h1>Progress Bars Queue <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23react-999" alt="#react"/> <img src="https://img.shields.io/badge/-%23ui--coding-999" alt="#ui-coding"/> <img src="https://img.shields.io/badge/-%23timers-999" alt="#timers"/> <img src="https://img.shields.io/badge/-%23state-999" alt="#state"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/718-progress-bars-queue" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Build a `ProgressQueue` component: an **Add** button that appends progress bars to a list. Each bar fills from 0% to 100% over a fixed time, but only a limited number of bars may fill at the same time. The others wait their turn, in the order they were added.

Think of it as a download manager that runs at most a few downloads in parallel.

```jsx
<ProgressQueue duration={2000} limit={3} />
```

Props:

- `duration`: milliseconds a bar takes to go from 0 to 100 once it starts. Defaults to `2000`.
- `limit`: the most bars that may fill at once. Defaults to `3`. You can assume both props do not change after the first render.

Rendering:

- A `<button type="button">` with the text `Add`.
- Below it, one element per bar, in the order they were added. Each bar has:
  - `role="progressbar"`
  - `aria-label="Bar <n>"`, 1-based, so the first bar is `Bar 1`
  - `aria-valuemin="0"`, `aria-valuemax="100"`
  - `aria-valuenow` set to the current progress as a whole number from `0` to `100`
  - an inner element whose width matches the progress, so it looks like a bar filling up

Behavior:

- There are no bars at first. Every click on **Add** appends a new bar at `0`.
- A bar starts filling as soon as fewer than `limit` bars are filling. Otherwise it stays at `0` until an earlier bar finishes.
- A filling bar grows linearly: halfway through `duration` it is around `50`. Update it often enough to look smooth (every frame, or at least every 50 ms).
- When a bar reaches `100` it stays full, and the next waiting bar starts.
- Progress never goes backwards and never goes above `100`.
- Clear any pending timer or animation frame when the component unmounts.
- It should fill at the same speed inside `<StrictMode>`.

### Example

With `duration={2000}` and `limit={3}`, the user clicks **Add** five times quickly.

- Bars 1, 2 and 3 start filling right away. Bars 4 and 5 stay at `0`.
- At about 1000 ms, bars 1 to 3 are around `50`.
- At about 2000 ms, bars 1 to 3 are at `100`, and bars 4 and 5 start.
- At about 4000 ms, every bar is full.

If the user then clicks **Add** again, the new bar starts at once, since no other bar is filling.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,718,react&title=718%20-%20Progress%20Bars%20Queue%20-%20react&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A718+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->