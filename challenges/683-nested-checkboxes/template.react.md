```jsx App.jsx 
import { NestedCheckboxes } from "./NestedCheckboxes";
import "./styles.css";

const categories = [
  {
    id: "fruits",
    label: "Fruits",
    children: [
      { id: "apple", label: "Apple" },
      { id: "banana", label: "Banana" },
      {
        id: "citrus",
        label: "Citrus",
        children: [
          { id: "lemon", label: "Lemon" },
          { id: "orange", label: "Orange" },
        ],
      },
    ],
  },
  {
    id: "vegetables",
    label: "Vegetables",
    children: [
      { id: "carrot", label: "Carrot" },
      { id: "pea", label: "Pea" },
    ],
  },
  { id: "bread", label: "Bread" },
];

export default function App() {
  return (
    <div>
      <h3>Shopping categories</h3>
      <NestedCheckboxes data={categories} />
    </div>
  );
}
```

```jsx NestedCheckboxes.jsx active
export function NestedCheckboxes({ data = [] }) {
  return <div></div>;
}
```

```css styles.css 
body {
  font-family: system-ui, sans-serif;
}

ul {
  list-style: none;
  margin: 0;
  padding-left: 20px;
}

li {
  margin: 4px 0;
}

label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}
```


