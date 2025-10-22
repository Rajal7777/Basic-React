import React from "react";
import LineItem from "./LineItem";

const ItemList = ({ lists, handleCheck, handleDelete }) => {
  return (
    <div>
      <ul>
        {lists.map((list) => (
          <LineItem
            key={list.id}
            list={list}
            handleCheck={handleCheck}
            handleDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
};

export default ItemList;
