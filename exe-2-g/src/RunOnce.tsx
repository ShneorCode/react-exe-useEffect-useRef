import { useEffect } from "react";

function RunOnce() {
  useEffect(() => {
    console.log("Mounted");
  }, []);

  return <h2>Hello Operator</h2>;
}

export default RunOnce;
