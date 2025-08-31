import { useRef, useState } from "react";
import TextBox from "./TextBox";

function Parent() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [value, setValue] = useState("");

  function showValue() {
    if (inputRef.current) {
      setValue(inputRef.current.value);
    }
  }

  return (
    <div>
      <TextBox ref={inputRef} />
      <button onClick={showValue}>Show Value</button>
      <p>Current value: {value}</p>
    </div>
  );
}

export default Parent;
