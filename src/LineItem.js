import React from "react";
import { FaTrashAlt } from "react-icons/fa";

const LineItem = ({ list, handleCheck, handleDelete }) => {
  return (
    <li className="item">
      <input
        type="checkbox"
        onChange={() => handleCheck(list.id)}
        checked={list.checked}
      />
      <label>{list.item}</label>
      <FaTrashAlt
        type="button"
        onClick={() => handleDelete(list.id)}
        tabIndex="0"
        aria-label={`Delete ${list.list}`
      }
      />
    </li>
  );
};

export default LineItem;
