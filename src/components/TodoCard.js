import React from "react";
import axios from "axios";

function TodoCard({ todo, index, fetchTodos }) {
  const handleDelete = async () => {
    if (!window.confirm("Delete task?")) return;

    try {
      await axios.delete(`http://localhost:8080/api/todos/${todo.id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  const handleComplete = async () => {
    try {
      await axios.put(
        `http://localhost:8080/api/todos/${todo.id}`,
        { ...todo, completed: !todo.completed },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className={`todo-card ${todo.completed ? "completed" : ""} ${todo.priority.toLowerCase()}`}
      draggable
      onDragStart={(e) => e.dataTransfer.setData("text/plain", index)}
    >
      <h3>{todo.title}</h3>
      <p>{todo.description}</p>
      <span className="priority">{todo.priority}</span>
      <div className="card-actions">
        <button onClick={handleComplete}>
          {todo.completed ? "Undo" : "Complete"}
        </button>
        <button onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
}

export default TodoCard;
