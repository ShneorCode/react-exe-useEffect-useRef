import { useRef, useState } from "react";

function ClickCounter() {
  const clicksRef = useRef(0);
  const [visibleCount, setVisibleCount] = useState(0);

  function handleClick() {
    clicksRef.current += 1; 
  }

  function showTotal() {
    setVisibleCount(clicksRef.current);
  }

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={showTotal}>Show Total Clicks</button>
      <p>Total Clicks: {visibleCount}</p>
    </div>
  );
}

export default ClickCounter;
