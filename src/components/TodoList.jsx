import "./Todolist.css";
import { useState } from "react";

const TodoList = () => {
  const [tasks, setTask] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const addTask = () => {
    if (input.trim() === "") {
      setError("todo can't be empty");
      return;
    }

    setTask([
      ...tasks,
      {
        id: Date.now(),
        text: input,
        completed: false,
      },
    ]);

    setInput("");
    setError("");
  };

  const deleteTask = (id) => {
    setTask(tasks.filter((task) => task.id !== id));
  };

  const completed = (id) => {
    setTask(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  return (
    <div className="body">
      <h1>Todo App</h1>

      <div className="todo-list">
        <input
          className="input"
          type="text"
          placeholder="Enter your tasks"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button className="submit" type="submit" onClick={addTask}>
          Add
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => completed(task.id)}
              />

              <span
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                }}
              >
                {task.text}
              </span>
              <p onClick={() => deleteTask(task.id)}>delete</p>
            </li>
          ))}
        </ul>

        {tasks.length === 0 && <p>No todo yet</p>}
      </div>
    </div>
  );
};

export default TodoList;
