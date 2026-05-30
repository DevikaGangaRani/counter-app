import React, { useState } from "react";
import Counter from "./Counter";

const CounterHub = () => {
  const [counter, setCounter] = useState([]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        padding: "8px",
      }}
    >
      <div
        style={{
          padding: "4px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "50%",
        }}
      >
        <div
          style={{
            border: "1px solid black",
            padding: "4px",
            borderRadius: "4px",
            width: "15%",
            background: "#959494",
            display: "flex",
            justifyContent: "center",
          }}
        >
          Counter Hub
        </div>

        <button onClick={() => setCounter([...counter, counter.length + 1])}>
          + ADD
        </button>
      </div>

      {counter.map((item, i) => {
        return (
          <div id={i}>
            <Counter
              showCross={counter.length > 1 ? true : false}
              counter={counter}
              setCounter={setCounter}
              counterIndex={i}
            />
          </div>
        );
      })}
    </div>
  );
};

export default CounterHub;
