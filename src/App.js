import "./styles.css";
import { useState } from "react";

export default function App() {
  return (
    <div className="App">
      <Counter />
    </div>
  );
}
function Counter() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);
  function handleStepPlus() {
    setStep((s) => s + 1);
  }
  function handleStepMinus() {
    setStep((s) => s - 1);
  }
  function handleCountPlus() {
    setCount((c) => c + step);
  }
  function handleCountMinus() {
    setCount((c) => c - step);
  }
  const date = new Date("june 21 2027");
  date.setDate(date.getDate() + count);
  return (
    <div>
      <div>
        <button onClick={handleStepMinus}>-</button>
        <span>Step:{step}</span>
        <button onClick={handleStepPlus}>+</button>
      </div>
      <div>
        <button onClick={handleCountMinus}>-</button>
        <span>Count:{count}</span>
        <button onClick={handleCountPlus}>+</button>
      </div>
      <p>
        <span>
          {count === 0
            ? "Today is "
            : count > 0
            ? `${count} days from today`
            : `${Math.abs(count)}days ago was`}
        </span>
        <span>{date.toDateString()}</span>
      </p>
    </div>
  );
}
