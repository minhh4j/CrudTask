import React, { useContext } from "react";
import { TaskContext } from "../context/taskContext";
import { useNavigate } from "react-router-dom";

function FilterTable() {
  const { task, status } = useContext(TaskContext);

  const navigate = useNavigate();
  const pendingTasks = task.filter((_, i) => !status[i]);
  const completedTasks = task.filter((_, i) => status[i]);

  return (
    <div className="flex justify-center gap-10 mt-10">
      <button
        onClick={() => navigate("/")}
        className="self-start bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
      >
        Back
      </button>
      <div className="w-80">
        <h2 className="text-xl font-semibold mb-4 text-amber-300">Pending Tasks</h2>
        <div className="space-y-3">
          {pendingTasks.length === 0 && (
            <p className="text-gray-500">No pending tasks</p>
          )}
          {pendingTasks.map((t, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded shadow-md text-gray-700"
            >
              {t}
            </div>
          ))}
        </div>
      </div>

      <div className="w-80">
        <h2 className="text-xl font-semibold mb-4 text-green-400">Completed Tasks</h2>
        <div className="space-y-3">
          {completedTasks.length === 0 && (
            <p className="text-gray-500">No completed tasks</p>
          )}
          {completedTasks.map((t, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded shadow-md text-black  "
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FilterTable;
