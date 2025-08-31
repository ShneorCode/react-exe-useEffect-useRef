import { forwardRef } from "react";

const TextBox = forwardRef<HTMLInputElement, {}>((_props, ref) => {
  return <input type="text" ref={ref} />;
});

export default TextBox;
