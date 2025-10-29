// import React, { useState } from "react";

// const Test = () => {
//   const [color, setColor] = useState("green");


//   return (
//     <div>
//       <div
//         className="container"
//        style={
//         {
//             backgroundColor: color,
//         }
//        }
//       >
//       </div>
//         <form onSubmit={(e) => e.preventDefault()}>
//         <input
//           type="text"
//           id="test"
//           placeholder="test"
//           value={color}
//           onChange={(e) => setColor(e.target.value)}
//         />
//         </form>
//     </div>
//   );
// };

// export default Test;

import { useRef, useState } from "react";

function Timer() {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  const increment = () => {
    countRef.current += 1;
    console.log("Ref Count:", countRef.current);
  };

  const updateState = () => {
    setCount(count + 1);
  };

  return (
    <div className="p-4">
      <p>State Count: {count}</p>
      <p>Ref Count (check console): {countRef.current}</p>

      <button onClick={increment} className="mr-2 bg-green-500 text-white px-4 py-2 rounded">
        Increase Ref (no re-render)
      </button>

      <button onClick={updateState} className="bg-blue-500 text-white px-4 py-2 rounded">
        Increase State (re-render)
      </button>
    </div>
  );
}

export default Timer;

