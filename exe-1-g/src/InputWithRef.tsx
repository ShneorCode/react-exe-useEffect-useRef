import { useRef } from "react";

function InputWithRef() {
  const inputRef = useRef<HTMLInputElement>(null);

  function clearInput() {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div>
      <input type="text" ref={inputRef} />
      <button onClick={clearInput}>Clear</button>
    </div>
  );
}

export default InputWithRef;
