import { useState } from "react";
import MyButton from "./components/MyButton";
import Products from "./components/Products";
import StateTest from "./components/StateTest";

export default function App() {
  const [counter, setCounter] = useState(1);

  return (
    <>
      <h1>Hello React</h1>

      <h2>Counter: {counter}</h2>

      <button onClick={() => setCounter(counter + 1)}>
        Click Me
      </button>

      <MyButton />

      <button onClick={() => setCounter(counter - 1)}>
        Decrease
      </button>

      <Products />

      <StateTest />
    </>
  );
}