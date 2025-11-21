import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./index.css";

const CreateTask = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("Pending");
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storedTasks);

    // Check if editing
    const id = searchParams.get("id");
    if (id) {
      const taskToEdit = storedTasks.find(t => t.id === parseInt(id));
      if (taskToEdit) {
        setTitle(taskToEdit.title);
        setStatus(taskToEdit.status);
        setEditId(taskToEdit.id);
      }
    }
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    let updatedTasks;

    if (editId) {
      // Edit existing task
      updatedTasks = tasks.map(t => 
        t.id === editId ? { ...t, title, status } : t
      );
    } else {
      // Create new task
      const newTask = {
        id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
        title,
        status
      };
      updatedTasks = [...tasks, newTask];
    }

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    navigate("/dashboard");
  };

  return (
    <div className="create-task-container">
      <h2>{editId ? "Edit Task" : "Create New Task"}</h2>
      <form className="create-task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <button type="submit">{editId ? "Update Task" : "Create Task"}</button>
      </form>
    </div>
  );
};

export default CreateTask;
