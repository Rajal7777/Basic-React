import React, { useState } from "react";

const Test = () => {
  const [color, setColor] = useState("green");


  return (
    <div>
      <div
        className="container"
       style={
        {
            backgroundColor: color,
        }
       }
      >
      </div>
        <form onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          id="test"
          placeholder="test"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        </form>
    </div>
  );
};

export default Test;
