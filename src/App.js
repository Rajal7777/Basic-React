import React, { useState } from "react";
import Header from "./Header";
import Content from "./Content";
import Footer from "./Footer";

function App() {
  const [lists, setLists] = useState([
    {
      id: 1,
      checked: false,
      item: "banana",
    },
    {
      id: 2,
      checked: true,
      item: "mango",
    },
  ]);

  const handleCheck = (id) => {
    const newList = lists.map((list) =>
      list.id === id ? { ...list, checked: !list.checked } : list
    );
    setLists(newList);
    localStorage.setItem("market", JSON.stringify(newList));
  };

  const handleDelete = (id) => {
    const newList = lists.filter((list) => list.id !== id);
    setLists(newList);
    localStorage.setItem("market", JSON.stringify(newList));
  };
  return (
    <div className="App">
      <Header />
      <Content
        lists={lists}
        handleCheck={handleCheck}
        handleDelete={handleDelete}
      />
      <Footer  length={lists.length}/>
    </div>
  );
}

export default App;
