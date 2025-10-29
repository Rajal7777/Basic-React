import React from "react";
import { FaTrashAlt } from "react-icons/fa";

const LineItem = ({ item, handleCheck, handleDelete }) => {
  return (
    <li className="item">
      <input
        type="checkbox"
        onChange={() => handleCheck(item.id)}
        checked={item.checked}
      />
      <label>{item.item}</label>
      <FaTrashAlt
        type="button"
        onClick={() => handleDelete(item.id)}
        tabIndex="0"
        aria-label={`Delete ${item.item}`
      }
      />
    </li>
  );
};

export default LineItem;
