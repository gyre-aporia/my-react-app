import { useState } from "react";
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="Counter">
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Plus 1</button>
      <button onClick={() => setCount(count - 1)} disabled={count <= 0}>Minus 1</button>
      <button onClick={() => setCount(0)}>Zero</button>
      <button onClick={() => setCount(Math.floor(Math.random() * 100))}>Random</button>
    </div>
  );
}

export default Counter;