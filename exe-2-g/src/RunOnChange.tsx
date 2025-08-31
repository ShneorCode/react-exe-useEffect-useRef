import { useState, useEffect } from "react";

function RunOnChange() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Counter changed:", count);
  }, [count]);

  return (
    <div>
      <p>Counter: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}

export default RunOnChange;
