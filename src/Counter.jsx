import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => setCount(prev => prev + 1);
  const decrease = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  return (
    <div style={{ margin: "10px 0" }}>
      <p>Current Value: {count}</p>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease} style={{ marginLeft: "5px" }}>Decrease</button>
      <button onClick={reset} style={{ marginLeft: "5px" }}>Reset</button>
    </div>
  );
}

export default Counter;
