import { useState } from "react";

function TimerWithState() {
  const [seconds, setSeconds] = useState(0);
  const [intervalId, setIntervalId] = useState<number | null>(null);

  function startTimer() {
    if (intervalId) return; 
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    setIntervalId(id);
  }

  function stopTimer() {
    if (intervalId) {
      clearInterval(intervalId);
      setIntervalId(null);
    }
  }

  return (
    <div>
      <p>Seconds: {seconds}</p>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </div>
  );
}

export default TimerWithState;
