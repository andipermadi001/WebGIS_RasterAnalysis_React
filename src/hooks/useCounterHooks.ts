import { useState } from "react";

// membuat custom hook
export const useCounter = () => {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount(count + 1);
  }

  function handleDecrement() {
    setCount(count - 1);
  }

  function handleResetCounter() {
    setCount(0);
  }

  return {
    count,
    handleDecrement,
    handleIncrement,
    handleResetCounter,
  };
};
