import React, { useState } from "react";
import axios from "axios";

function TodoModal({ setShowModal, fetchTodos }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleAdd = async () => {
    if (!title.trim()) return;

    try {
      await axios.post(
        "http://localhost:8080/api/todos",
        { title, description, priority },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      fetchTodos();
      setShowModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="modal-bg" onClick={() => setShowModal(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Add New Task</h3>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <button onClick={handleAdd}>Add Task</button>
      </div>
    </div>
  );
}

export default TodoModal;
