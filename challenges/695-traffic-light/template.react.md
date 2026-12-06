```jsx App.jsx 
import { TrafficLight } from "./TrafficLight";
import "./styles.css";

export default function App() {
  return (
    <div className="app">
      <h3>Traffic Light</h3>
      <TrafficLight durations={{ green: 3000, yellow: 1000, red: 4000 }} />
    </div>
  );
}
```

```jsx TrafficLight.jsx active
export function TrafficLight({
  durations = { green: 3000, yellow: 1000, red: 4000 },
}) {
  return <div></div>;
}
```

```css styles.css 
body {
  font-family: system-ui, sans-serif;
}

.app {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

[role="img"] {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  background: #222;
  border-radius: 12px;
}

[data-color] {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  opacity: 0.25;
  transition: opacity 150ms;
}

[data-color="red"] {
  background: #e53935;
}

[data-color="yellow"] {
  background: #fdd835;
}

[data-color="green"] {
  background: #43a047;
}

[data-on="true"] {
  opacity: 1;
}
```


