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
