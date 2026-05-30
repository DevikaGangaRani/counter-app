import React, { useState } from "react";

const Counter = ({ showCross, counter, setCounter, counterIndex }) => {
  const [value, setValue] = useState(0);
  const [count, setCount] = useState(1);

  const increment = () => {
    setValue(value + count);
  };
  const decrement = () => {
    if (value === 0) return;
    if (value < 0) return 0;
    setValue(value - count);
  };

  const reset = () => {
    setValue(0);
    setCount(0);
  };

  const deleteCounter = (i) => {
    setCounter((item) => {
      console.log(item, i);
      return item.filter((_a, index) => index !== i);
    });
  };

  return (
    <div
      style={{ width: "50%", display: "flex", justifyContent: "space-between" }}
    >
      <div style={{ display: "flex", gap: "6px" }}>
        <input
          defaultValue={count}
          value={count}
          onChange={(e) => setCount(e.target.value)}
        />
        <button onClick={() => increment()}>+</button>
        <div
          style={{
            border: "1px solid black",
            borderRadius: "4px",
            padding: "4px",
            minWidth: "20px",
            width: "fit-content",
          }}
        >
          {value < 0 ? 0 : value}
        </div>
        <button onClick={() => decrement()}>-</button>
        <button onClick={() => reset()}>reset</button>
      </div>
      {counter.length && (
        <button onClick={() => deleteCounter(counterIndex)}>X</button>
      )}
    </div>
  );
};

export default Counter;
