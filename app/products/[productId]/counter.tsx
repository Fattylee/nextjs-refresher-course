"use client";
import { useState } from "react";
export default function Counter() {
  // create a count state using useState hook
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount((c) => c + 1)}>Count++: {count}</button>
  );
}
