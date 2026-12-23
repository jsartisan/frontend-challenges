```jsx App.jsx 
import { useState } from "react";
import { OtpInput } from "./OtpInput";
import "./styles.css";

export default function App() {
  const [code, setCode] = useState("");

  return (
    <div className="app">
      <h3>Enter the code we sent you</h3>
      <OtpInput length={6} onComplete={setCode} />
      <p>{code ? `Verifying ${code}...` : "Waiting for 6 digits"}</p>
    </div>
  );
}
```

```jsx OtpInput.jsx active
export function OtpInput({ length = 6, onComplete }) {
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
}

.otp {
  display: flex;
  gap: 8px;
}

.otp input {
  width: 40px;
  height: 48px;
  font-size: 24px;
  text-align: center;
  border: 1px solid #bdbdbd;
  border-radius: 6px;
}

.otp input:focus {
  outline: 2px solid #1e88e5;
  outline-offset: 1px;
}
```


