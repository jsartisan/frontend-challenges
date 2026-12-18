```jsx App.jsx 
import { ProgressQueue } from "./ProgressQueue";
import "./styles.css";

export default function App() {
  return (
    <div className="app">
      <h3>Progress Bars Queue</h3>
      <ProgressQueue duration={2000} limit={3} />
    </div>
  );
}
```

```jsx ProgressQueue.jsx active
export function ProgressQueue({ duration = 2000, limit = 3 }) {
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
  max-width: 320px;
}

.bars {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
}

.bar {
  height: 16px;
  border-radius: 8px;
  background: #e0e0e0;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background: #43a047;
}
```


