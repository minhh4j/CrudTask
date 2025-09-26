import { useContext } from "react";
import { TaskContext } from "../context/taskContext.js"; 
import { useNavigate } from "react-router-dom";

function TaskInput() {
  const { text, setText, handleClick } = useContext(TaskContext);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center mt-10 space-y-4">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task"
        className="w-80 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <div className="flex space-x-4">
        <button
          onClick={handleClick}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Add Task
        </button>

        <button
          onClick={() => navigate("/tasklist")}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
        >
          Listed Task
        </button>

        <button
          onClick={() => navigate("/statusTable")}
          className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition"
        >
          Filtered Task
        </button>
      </div>
    </div>
  );
}

export default TaskInput;
