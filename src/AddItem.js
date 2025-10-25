import React from "react";
import { FaPlus } from "react-icons/fa";
import { useRef } from "react";
import "./index.css";

const AddItem = ({ newItem, setNewItem, handleSubmit }) => {
  const inputRef = useRef();
  return (
    <form
      onSubmit={handleSubmit}
     className="addForm">
      <label htmlFor="addItem"> </label>
      <input
        autoFocus
        ref={inputRef}
        id="addItem"
        placeholder="add item"
        type="text"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        required
      />
      <button type="submit" aria-label="Add Item"
      onClick={() => inputRef.current.focus()} >
        <FaPlus />
      </button>

     
    </form>
  );
};

export default AddItem;
