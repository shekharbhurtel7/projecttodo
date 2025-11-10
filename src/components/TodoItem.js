import React from "react";

function TodoItem({ todo, handleDelete }) {
  return (
    <li>
      {todo.title} <button onClick={() => handleDelete(todo.id)}>Delete</button>
    </li>
  );
}

export default TodoItem;