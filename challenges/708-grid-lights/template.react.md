```jsx App.jsx 
import { GridLights } from "./GridLights";
import "./styles.css";

export default function App() {
  return (
    <div className="app">
      <h3>Grid Lights</h3>
      <GridLights
        layout={[
          [1, 1, 1],
          [1, 0, 1],
          [1, 1, 1],
        ]}
        delay={300}
      />
    </div>
  );
}
```

```jsx GridLights.jsx active
export function GridLights({
  layout = [
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1],
  ],
  delay = 300,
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

.grid {
  display: grid;
  gap: 8px;
  width: 240px;
}

.grid button {
  aspect-ratio: 1;
  border: 2px solid #444;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
}

.grid button[aria-pressed="true"] {
  background: #43a047;
}

.grid button:disabled {
  cursor: not-allowed;
}
```


