import React, { useEffect, useState } from "react";
import Header from "./Header";
import Content from "./Content";
import Footer from "./Footer";
import AddItem from "./AddItem";
import SearchItem from "./SearchItem";

function App() {
  const [lists, setLists] = useState(
    JSON.parse(localStorage.getItem("market")) || []
  );
  const [newItem, setNewItem] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
  localStorage.setItem("market", JSON.stringify(lists))
  }, [lists]);

  //add new item
  const addItem = (item) => {
    const id = lists.length ? lists[lists.length - 1].id + 1 : 1;
    const myNewItem = { id, checked: false, item };
    const newList = [...lists, myNewItem];
    setLists(newList);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newItem) return;
    addItem(newItem);
    setNewItem("");
  };


  const handleCheck = (id) => {
    const newList = lists.map((list) =>
      list.id === id ? { ...list, checked: !list.checked } : list
    );
    setLists(newList);
  };

  const handleDelete = (id) => {
    const newList = lists.filter((list) => list.id !== id);
    setLists(newList);
  };
  return (
    <div className="App">
      <Header />
      <AddItem
        newItem={newItem}
        setNewItem={setNewItem}
        handleSubmit={handleSubmit}
      />
      <SearchItem search={search} setSearch={setSearch} />
      <Content
        lists={lists.filter((list) =>
          list.item.toLowerCase().includes(search.toLowerCase())
        )}
        handleCheck={handleCheck}
        handleDelete={handleDelete}
      />
      {/*   <Test /> */}
      <Footer length={lists.length} />
    </div>
  );
}

export default App;
