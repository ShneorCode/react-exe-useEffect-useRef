import RunOnce from "./RunOnce";
import RunOnChange from "./RunOnChange";
import FetchData from "./FetchData";
import TimerWithCleanup from "./TimerWithCleanup";
import FullNameBuilder from "./FullNameBuilder";

function App() {
  return (
    <div>
      <h2>Run Once</h2>
      <RunOnce />
      <hr></hr>
      <h2>Run on Change</h2>
      <RunOnChange />
      <hr></hr>
      <h2>Fetch Data</h2>
      <FetchData />
      <hr></hr>
      <h2>Timer with Cleanup</h2>
      <TimerWithCleanup />
      <hr></hr>
      <h2>Full Name Builder</h2>
      <FullNameBuilder />
    </div>
  );
}

export default App;
