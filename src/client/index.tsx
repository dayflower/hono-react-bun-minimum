import { useState } from "react";
import { createRoot } from "react-dom/client";
import bunLogo from "./assets/bun.svg";
import honoLogo from "./assets/hono.svg";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        Increment
      </button>
    </div>
  );
}

function ClockButton() {
  const [result, setResult] = useState<string | null>(null);

  const handleClick = async () => {
    const res = await fetch("/api/clock");
    const data = {
      url: res.url,
      status: res.status,
      headers: Object.fromEntries(res.headers.entries()),
      body: await res.json(),
    };
    setResult(JSON.stringify(data, null, 2));
  };

  return (
    <div>
      <button type="button" onClick={handleClick}>
        Fetch Clock
      </button>
      {result && <pre>{result}</pre>}
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Hono + Bun + React</h1>

      <div>
        <img src={honoLogo} alt="Hono" width={64} />
        <img src={bunLogo} alt="Bun" width={64} />
        <img src="/static/react.svg" alt="React" width={64} />
      </div>

      <Counter />

      <ClockButton />
    </div>
  );
}

const container = document.getElementById("root");
if (!container) throw new Error("root element not found");
createRoot(container).render(<App />);
