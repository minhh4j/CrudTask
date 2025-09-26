import { useState } from "react";
import { TaskContext } from "./taskContext";
import { useNavigate } from "react-router-dom";

export const TaskProvider = ({ children }) => {
  const [text, setText] = useState("");
  const [task, setTask] = useState([]);          // array of strings
  const [status, setStatus] = useState([]);      // array of booleans: false = pending, true = completed
  const [index, setIndex] = useState(null);

  const navigate = useNavigate();

  // Add new task or update existing
  const handleClick = () => {
    if (!text.trim()) return;

    if (index !== null) {
      const newTask = [...task];
      newTask[index] = text;
      setTask(newTask);
      setIndex(null);
      setText("");
      navigate("/tasklist");
    } else {
      setTask([...task, text]);
      setStatus([...status, false]); // new task = pending
      setText("");
    }
  };

  const handleEdit = (ind, value) => {
    setText(value);
    setIndex(ind);
    navigate("/");
  };

  const handleDelete = (ind) => {
    const newTask = task.filter((_, idx) => idx !== ind);
    const newStatus = status.filter((_, idx) => idx !== ind);
    setTask(newTask);
    setStatus(newStatus);
  };

  const handleCompleteTask = (ind) => {
    const newStatus = [...status];
    newStatus[ind] = true; 
    setStatus(newStatus);
  };

  return (
    <TaskContext.Provider
      value={{
        text,
        task,
        setText,
        handleClick,
        handleEdit,
        handleDelete,
        status,
        handleCompleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
