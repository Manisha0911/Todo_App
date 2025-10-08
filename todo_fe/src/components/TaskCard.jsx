import React from "react";

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex justify-between items-center mb-3">
      <div>
        <h3 className="text-lg font-semibold">{task.title}</h3>
        <p className="text-sm text-gray-500">{task.description}</p>
        <span
          className={`mt-1 inline-block px-2 py-1 text-xs rounded ${
            task.status === "completed"
              ? "bg-green-100 text-green-800"
              : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {task.status}
        </span>
      </div>
      <div className="flex space-x-2">
        <button
          onClick={() => onEdit(task)}
          className="text-blue-500 hover:underline text-sm"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="text-red-500 hover:underline text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
}