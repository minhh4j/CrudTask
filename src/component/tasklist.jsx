import React, { useContext } from "react";
import { TaskContext } from "../context/taskContext";
import { useNavigate } from "react-router-dom";

function Tasklist() {
  const { task, handleDelete, handleEdit, status, handleCompleteTask } =
    useContext(TaskContext);
    const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center mt-10 space-y-4">
      {task.length === 0 && <p className="text-gray-500">No tasks available</p>}

      {task.map((t, index) => (
        <div
          key={index}
          className="flex items-center justify-between w-80 bg-white p-4 rounded shadow-md"
        >
          <span
            className={`flex-1 ${
              status[index] ? " text-green-400" : ""
            }`}
          >
            {t}
          </span>

          <div className="flex space-x-2">
            <button
              onClick={() => handleEdit(index, t)}
              className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500 transition"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(index)}
              className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition"
            >
              Delete
            </button>

            <button
              onClick={() => handleCompleteTask(index)}
              className={`px-2 py-1 rounded transition ${
                status[index]
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : "bg-green-500 text-white hover:bg-green-600"
              }`}
              disabled={status[index]} 
            >
              {status[index] ? "Completed" : "Pending"}
            </button>
          </div>
        </div>
      ))}
              <button
  onClick={() => navigate('/')}
  className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
>
  Back
</button>
    </div>
  );
}

export default Tasklist;
