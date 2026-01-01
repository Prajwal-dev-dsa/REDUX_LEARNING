import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  decrementByAmount,
  increment,
  incrementByAmount,
} from "./redux/slices/counterSlice";

export default function App() {
  const dispatch = useDispatch();
  const value = useSelector((state) => state.counter.value);
  const [x, setX] = useState("");
  const [y, setY] = useState("");

  return (
    <div className="container">
      <h2>Value: {value}</h2>

      <div className="btn-group">
        <button onClick={() => dispatch(increment())}>Increment</button>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
        <button onClick={() => dispatch(incrementByAmount(Number(x)))}>
          Increment by amount
        </button>
        <button onClick={() => dispatch(decrementByAmount(Number(y)))}>
          Decrement by amount
        </button>
      </div>

      <div className="inputs">
        <input
          type="text"
          placeholder="Enter X"
          value={x}
          onChange={(e) => setX(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Y"
          value={y}
          onChange={(e) => setY(e.target.value)}
        />
      </div>
    </div>
  );
}
