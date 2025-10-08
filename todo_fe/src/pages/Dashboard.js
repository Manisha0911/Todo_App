import React, { useEffect, useState } from "react";
import { fetchTasks, deleteTask, updateTask, removeToken } from "../api";

export default function Dashboard({ onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: "", description: "" });

  const loadTasks = async () => {
    const data = await fetchTasks();
    data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAdd = async () => {
    if (!newTask.title) return;
    await fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(newTask),
    });
    setNewTask({ title: "", description: "" });
    loadTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    loadTasks();
  };

  const toggleStatus = async (task) => {
    await updateTask(task._id, {
      ...task,
      status: task.status === "pending" ? "completed" : "pending",
    });
    loadTasks();
  };

  const handleLogout = () => {
    removeToken();
    onLogout();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        <div className="mb-6 flex gap-2">
          <input
            type="text"
            placeholder="Task title"
            value={newTask.title}
            onChange={(e) =>
              setNewTask({ ...newTask, title: e.target.value })
            }
            className="flex-1 p-2 border border-gray-300 rounded"
          />
          <input
            type="text"
            placeholder="Description"
            value={newTask.description}
            onChange={(e) =>
              setNewTask({ ...newTask, description: e.target.value })
            }
            className="flex-1 p-2 border border-gray-300 rounded"
          />
          <button
            onClick={handleAdd}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Add
          </button>
        </div>

{/* Showing task list here */}
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="p-4 bg-white rounded shadow flex justify-between items-center"
            >
              <div>
                <h2 className="text-lg font-semibold">{task.title}</h2>
                <p className="text-gray-600">{task.description}</p>
                <p className="text-sm text-gray-400">
                  Created: {new Date(task.createdAt).toLocaleString()}
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <span
                  className={`px-2 py-1 rounded text-white text-sm ${
                    task.status === "completed" ? "bg-green-500" : "bg-orange-500"
                  }`}
                >
                  {task.status}
                </span>
                <button
                  onClick={() => toggleStatus(task)}
                  className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                >
                  Toggle
                </button>
                <button
                  onClick={() => handleDelete(task._id)}
                  className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}