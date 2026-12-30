<!--info-header-start--><h1>Traffic Light <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23react-999" alt="#react"/> <img src="https://img.shields.io/badge/-%23ui--coding-999" alt="#ui-coding"/> <img src="https://img.shields.io/badge/-%23timers-999" alt="#timers"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/695-traffic-light" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Build a `TrafficLight` component that cycles through its lights on its own, like the signal at a road crossing, and that can be paused and resumed without losing track of time.

```jsx
<TrafficLight durations={{ green: 3000, yellow: 1000, red: 4000 }} />
```

Props:

- `durations`: how long each light stays on, in milliseconds, shaped `{ green, yellow, red }`. Defaults to `{ green: 3000, yellow: 1000, red: 4000 }`. You can assume it does not change after the first render.

Rendering:

- A wrapper `<div>` with `role="img"` and `aria-label="Traffic light showing <color>"`, where `<color>` is the light that is currently on, so screen reader users get the state too.
- Inside it, three lamps in this order from top to bottom: red, yellow, green. Each lamp is an element with a `data-color` attribute (`"red"`, `"yellow"` or `"green"`) and a `data-on` attribute that is `"true"` for the lamp that is on and `"false"` for the others. Exactly one lamp is on at any time.
- Below the light, a `<button>` whose text is `Pause` while the light is running and `Resume` while it is paused.

Behavior:

- The light starts on **green** and moves green → yellow → red → green → … forever, each light staying on for its duration.
- Clicking **Pause** freezes the current light. Nothing changes while paused, however long it lasts.
- Clicking **Resume** continues with the time that was **left** on the current light, not a fresh full duration. Pausing and resuming several times during the same light keeps adding up correctly.
- Clear any pending timer when the component unmounts.
- It should behave the same inside `<StrictMode>`.

### Example

With the default durations:

1. At 0 ms the green lamp is on.
2. At 2000 ms you click **Pause**. Green has 1000 ms left.
3. Ten seconds later you click **Resume**. Green stays on for another 1000 ms, then yellow comes on for 1000 ms, then red for 4000 ms.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,695,react&title=695%20-%20Traffic%20Light%20-%20react&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A695+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->