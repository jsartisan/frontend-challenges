```jsx App.jsx 
import { UndoableCounter } from "./UndoableCounter";
import "./styles.css";

export default function App() {
  return (
    <div className="app">
      <h3>Undoable counter</h3>
      <UndoableCounter initialValue={0} limit={20} />
    </div>
  );
}
```

```jsx UndoableCounter.jsx active
export function UndoableCounter({ initialValue = 0, limit = 20 }) {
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
  gap: 12px;
  max-width: 420px;
}

button {
  min-width: 48px;
  padding: 4px 8px;
}

output {
  font-size: 32px;
  font-variant-numeric: tabular-nums;
}

table {
  border-collapse: collapse;
  width: 100%;
}

th,
td {
  border: 1px solid #e0e0e0;
  padding: 4px 8px;
  text-align: right;
}
```


