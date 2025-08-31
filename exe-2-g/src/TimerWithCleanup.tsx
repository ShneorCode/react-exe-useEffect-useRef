import { useEffect, useState } from "react";

function TimerWithCleanup() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => {
      clearInterval(id); 
      console.log("Timer stopped");
    };
  }, []);

  return <p>Seconds: {seconds}</p>;
}

export default TimerWithCleanup;
