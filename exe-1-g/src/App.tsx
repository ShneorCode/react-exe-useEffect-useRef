import InputWithState from "./InputWithState";
import InputWithRef from "./InputWithRef";
import Parent from "./Parent";
import CounterWithHistory from "./CounterWithHistory";
import TimerWithState from "./TimerWithState";
import TimerWithRef from "./TimerWithRef";
import ClickCounter from "./ClickCounter"

function App() {
  return (
    <div>
      <h2>useState</h2>
      <InputWithState />

      <h2>useRef</h2>
      <InputWithRef />
      <br />
      <Parent />
      <br />
      <p>CounterWithHistory:</p>
      <CounterWithHistory />
      <br />
      <p>TimerWithState:</p>
      <TimerWithState />
      <br />
      <p>TimerWithRef:</p>
      <TimerWithRef />
      <br />
      <p>ClickCounter:</p>
      <ClickCounter />

    </div>
  );
}

export default App;
