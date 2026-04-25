import { useCounterStore } from "../store/useCounterStore";

export default function PipContent() {
  const { count, inc, dec, reset } = useCounterStore();

  return (
    <div style={{ textAlign: "center" }}>
      <h3>Picture In Picture Window 🚀</h3>
      <p>Count: {count}</p>
      <button onClick={inc}>Increment</button>
      <button onClick={reset}>Reset</button>
      <button onClick={dec}>Decrement</button>
    </div>
  );
}
