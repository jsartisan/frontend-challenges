<Steps>

<Step title="Plan it before you code">

Try the challenge yourself first. If you're stuck, here's the idea in plain words, with no code yet.

A stopwatch only needs to remember two things: how much time has passed, and whether it's running. The screen shows the time and picks the button label from those two values.

While it runs, something has to update the time many times per second. In the browser that's `setInterval`. Starting creates the interval, stopping clears it, and reset stops it and sets the time back to zero.

The steps below build the display first, then the ticking, then the finishing touches.

</Step>

<Step title="Model the state and format the time">

The stopwatch needs two pieces of state: how many milliseconds have passed, and whether it is running. Everything on screen comes from those two values.

Store the time as a single number of milliseconds and format it only when rendering. Converting is plain division: an hour is 3,600,000 ms, a minute 60,000 ms and a second 1,000 ms. `padStart` keeps every part a fixed width, so the digits don't jump around while the time changes.

<Sandpack>

```jsx Stopwatch.jsx
import { useState } from "react";

function formatTime(ms) {
  const pad = (value, length = 2) => String(value).padStart(length, "0");
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor(ms / 60000) % 60;
  const seconds = Math.floor(ms / 1000) % 60;

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(ms % 1000, 3)}`;
}

export function Stopwatch() {
  const [elapsed, setElapsed] = useState(3723456);
  const [running, setRunning] = useState(false);

  return (
    <div>
      <p>{formatTime(elapsed)}</p>
      <div>
        <button onClick={() => setRunning(!running)}>{running ? "Stop" : "Start"}</button>{" "}
        <button onClick={() => setElapsed(0)}>Reset</button>
      </div>
    </div>
  );
}
```

</Sandpack>

The starting value of 3,723,456 ms shows the format: `01:02:03:456`. The buttons change state, but nothing ticks yet.

</Step>

<Step title="Make it tick">

When the stopwatch starts, run a `setInterval` that updates the time every 10 ms, and keep its id in a ref so `stop` can clear it. A ref fits because the id isn't shown on screen, and changing it shouldn't re-render.

Don't add 10 to the time on each tick. Browsers delay timers when the page is busy or the tab is in the background, so a counter falls behind. Instead, remember when the stopwatch started and compute `Date.now() - startedAt` on every tick. Starting from `Date.now() - elapsed` lets the stopwatch resume from where it was stopped.

<Sandpack>

```jsx Stopwatch.jsx
import { useRef, useState } from "react";

function formatTime(ms) {
  const pad = (value, length = 2) => String(value).padStart(length, "0");
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor(ms / 60000) % 60;
  const seconds = Math.floor(ms / 1000) % 60;

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(ms % 1000, 3)}`;
}

export function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  function start() {
    const startedAt = Date.now() - elapsed;

    intervalRef.current = setInterval(() => {
      setElapsed(Date.now() - startedAt);
    }, 10);
    setRunning(true);
  }

  function stop() {
    clearInterval(intervalRef.current);
    setRunning(false);
  }

  return (
    <div>
      <p>{formatTime(elapsed)}</p>
      <div>
        <button onClick={running ? stop : start}>{running ? "Stop" : "Start"}</button>{" "}
        <button onClick={() => setElapsed(0)}>Reset</button>
      </div>
    </div>
  );
}
```

</Sandpack>

Start, stop and start again: the time continues from where it paused. Reset still has a bug, though. Press it while the stopwatch runs and the next tick puts the old time back.

</Step>

<Step title="Fix reset, toggle on click, and clean up">

Three changes finish the component:

- **Reset** stops the interval before setting the time to zero, so no tick can bring the old time back.
- **Clicking the timer** calls the same `toggle` as the Start/Stop button, so the label always matches the state. The timer is a `<button>`, which makes it reachable with the keyboard and announced as clickable by screen readers.
- **Cleanup**: an effect with no dependencies returns a function that clears the interval when the component unmounts. Without it the interval keeps calling `setElapsed` on a component that is gone.

<Sandpack>

```jsx Stopwatch.jsx
import { useEffect, useRef, useState } from "react";

function formatTime(ms) {
  const pad = (value, length = 2) => String(value).padStart(length, "0");
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor(ms / 60000) % 60;
  const seconds = Math.floor(ms / 1000) % 60;

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(ms % 1000, 3)}`;
}

export function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  function start() {
    const startedAt = Date.now() - elapsed;

    intervalRef.current = setInterval(() => {
      setElapsed(Date.now() - startedAt);
    }, 10);
    setRunning(true);
  }

  function stop() {
    clearInterval(intervalRef.current);
    setRunning(false);
  }

  function toggle() {
    if (running) stop();
    else start();
  }

  function reset() {
    stop();
    setElapsed(0);
  }

  return (
    <div>
      <button onClick={toggle}>
        {formatTime(elapsed)}
      </button>
      <div>
        <button onClick={toggle}>{running ? "Stop" : "Start"}</button>{" "}
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
```

</Sandpack>

</Step>

</Steps>
