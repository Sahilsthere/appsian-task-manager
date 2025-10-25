import { useState, useEffect } from "react";
import axios from "axios";
import { Task } from "./types";

const API_URL = "https://appsian-task-manager.onrender.com/api/tasks";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all"); // Added filter state
  const [loading, setLoading] = useState(false); // Added loading state

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await axios.get<Task[]>(API_URL);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);


  const addTask = async () => {
    if (!newTask.trim()) return;
    await axios.post(API_URL, { description: newTask, isCompleted: false });
    setNewTask("");
    fetchTasks();
  };

  const toggleTask = async (id: number) => {
    await axios.put(`${API_URL}/${id}/toggle`);
    fetchTasks();
  };

  const deleteTask = async (id: number) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTasks();
  };

  // Filtered tasks based on the filter state
  const filtered = tasks.filter((t) => {
    if (filter === "all") return true;
    if (filter === "active") return !t.isCompleted;
    if (filter === "completed") return t.isCompleted;
    return true;
  });

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">📝 Task Manager</h1>

      <div className="input-group mb-3">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          className="form-control"
        />
        <button onClick={addTask} className="btn btn-primary">
          Add
        </button>
      </div>

      <div className="btn-group mb-3">
        <button
          className={`btn btn-${filter === "all" ? "primary" : "outline-primary"}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`btn btn-${filter === "active" ? "primary" : "outline-primary"}`}
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button
          className={`btn btn-${filter === "completed" ? "primary" : "outline-primary"}`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul className="list-group">
          {filtered.map((t) => (
            <li
              key={t.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <input
                  type="checkbox"
                  checked={t.isCompleted}
                  onChange={() => toggleTask(t.id)}
                  className="form-check-input me-2"
                />
                <span style={{ textDecoration: t.isCompleted ? "line-through" : "none" }}>
                  {t.description}
                </span>
              </div>
              <button className="btn btn-danger btn-sm" onClick={() => deleteTask(t.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
