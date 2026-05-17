import React, { useState } from "react";

function Count() {
  const [count, setcount] = useState(10);
  const [name, setname] = useState("user");

  function increment() {
    setcount(count + 1);
  }

  function decrement() {
    setcount(count - 1);
  }

  function getvalue(e) {
    setname(e.target.value);
  }

  return (
    <>
      <h1>My name is {name}</h1>

      <input
        type="text"
        onChange={getvalue}
        className="border py-1 px-2 rounded-2xl border-amber-700"
      />

      <h1>Count is : {count}</h1>

      <button
        onClick={increment}
        className="border px-4 py-1 rounded bg-blue-950 text-white"
      >
        Increment
      </button>

      <button
        onClick={decrement}
        className="border px-4 py-1 rounded bg-red-950 text-white"
      >
        Decrement
      </button>
    </>
  );
}

export default Count;