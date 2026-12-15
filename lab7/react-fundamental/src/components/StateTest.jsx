
import { useState } from "react";
import BookList from "./BookList";
import MyButton from "./MyButton";
import Products from "./Products";

export default function StateTest() {

  const [counter, setCounter] = useState(1);

  return (
    <>
      <h1>Hello React</h1>

      <h2>Counter: {counter}</h2>

      <button onClick={() => setCounter(counter + 1)}>
        Click Me
      </button>

      <MyButton />
      <MyButton />
      <MyButton />
      <MyButton />

      <button onClick={() => setCounter(counter - 1)}>
        Decrease
      </button>

      <Products />
    </>
  );
}
