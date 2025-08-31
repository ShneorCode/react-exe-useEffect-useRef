import { useState } from "react";

function InputWithState() {
  const [text, setText] = useState("");

  function clearInput() {
    setText("");
  }

  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={clearInput}>Clear</button>
    </div>
  );
}

export default InputWithState;
