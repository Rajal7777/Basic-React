import React, { useEffect, useState } from "react";
import Header from "./Header";
import Content from "./Content";
import Footer from "./Footer";
import AddItem from "./AddItem";
import SearchItem from "./SearchItem";
import apiRequest from "./apiRequest";
// import Test from "./Test";

function App() {
  const API = "http://localhost:3500/items";
  const [newItem, setNewItem] = useState("");
  const [search, setSearch] = useState("");
  const [items, setItems] = useState([]);
  const [fetchError, setFetchError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(API);
        if (!response.ok) throw Error("Did not found the expected data");
        const listItem = await response.json();
        setItems(listItem);
        setFetchError(null);
      } catch (error) {
        setFetchError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    setTimeout(() => {
      (async () => await fetchItems())();
    }, 1000);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newItem) return;
    addItem(newItem);
    setNewItem("");
  };

  //add new item
  const addItem = async (item) => {
   const id = items.length ? items[items.length - 1].id + 1 : 1;
    const myNewItem = { id, checked: false, item };
    const newitems = [...items, myNewItem];
    setItems(newitems);

    const postOption = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(myNewItem),
    };
    const result = await apiRequest(API, postOption);
    if (result) setFetchError(result);
    console.log(result);
  };

  const handleCheck = async (id) => {
    const newitems = items.map((list) =>
      list.id === id ? { ...list, checked: !list.checked } : list
    );
    setItems(newitems);
    const myItem = newitems.filter((item) => item.id === id);
     const updateOptions = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ checked: myItem[0].checked }),
    };
    const reqUrl = `${API}/${id}`;
    const result = await apiRequest(reqUrl, updateOptions);
    if (result) setFetchError(result);
  };

    const handleDelete = async (id) => {
    const listItems = items.filter((item) => item.id !== id);
   
    setItems(listItems);

    const deleteOptions = { method: 'DELETE' };
    const reqUrl = `${API}/${id}`;
    const result = await apiRequest(reqUrl, deleteOptions);
    if (result) setFetchError(result);
  }

    return (
      <div className="App">
        <Header />
        <AddItem
          newItem={newItem}
          setNewItem={setNewItem}
          handleSubmit={handleSubmit}
        />
        <SearchItem search={search} setSearch={setSearch} />

        <main>
          {isLoading && <p>Loading...</p>}
          {fetchError && (
            <p style={{ color: "red" }}> {`Error: ${fetchError}`} </p>
          )}
          {!fetchError && !isLoading && (
            <Content
              items={items.filter((list) =>
                list.item.toLowerCase().includes(search.toLowerCase())
              )}
              handleCheck={handleCheck}
              handleDelete={handleDelete}
            />
          )}
        </main>
        {/* <Test /> */}
        <Footer length={items.length} />
      </div>
    );
  };


export default App;
