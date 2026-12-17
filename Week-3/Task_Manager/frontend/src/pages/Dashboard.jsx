
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";

export default function Dashboard() {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks");
      setTasks(response.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const taskData = {
        title,
        description,
        dueDate: dueDate || null,
      };

      if (editingId) {
        await API.put(`/tasks/${editingId}`, taskData);
      } else {
        await API.post("/tasks", taskData);
      }

      resetForm();
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task");
    }
  };

  const handleEdit = (task) => {
    setEditingId(task._id);
    setTitle(task.title);
    setDescription(task.description || "");
    setDueDate(task.dueDate ? task.dueDate.slice(0, 10) : "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStatusChange = async (task, status) => {
    try {
      await API.put(`/tasks/${task._id}`, { status });
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update task");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete task");
    }
  };

  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Task Manager</h1>
          <p>Welcome, {user?.name || "User"}!</p>
        </div>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </header>

      <main className="dashboard-content">
        <section className="stats">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <p>{tasks.length}</p>
          </div>

          <div className="stat-card">
            <h3>Completed</h3>
            <p>{completedCount}</p>
          </div>

          <div className="stat-card">
            <h3>Remaining</h3>
            <p>{tasks.length - completedCount}</p>
          </div>
        </section>

        <section className="task-form-section">
          <h2>{editingId ? "Edit Task" : "Add New Task"}</h2>

          <form onSubmit={handleSubmit} className="task-form">
            <input
              type="text"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder="Task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
            />

            <label htmlFor="dueDate">Due Date</label>
            <input
              id="dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <div className="form-actions">
              <button type="submit">
                {editingId ? "Update Task" : "Add Task"}
              </button>

              {editingId && (
                <button type="button" className="cancel-btn" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="tasks-section">
          <div className="tasks-heading">
            <h2>My Tasks</h2>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Tasks</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {error && <p className="error-message">{error}</p>}

          {filteredTasks.length === 0 ? (
            <p className="empty-message">No tasks found. Add a new task!</p>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <article className="task-card" key={task._id}>
                  <div className="task-details">
                    <h3>{task.title}</h3>
                    <p>{task.description || "No description"}</p>

                    {task.dueDate && (
                      <small>
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </small>
                    )}

                    <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
                      {task.status}
                    </span>
                  </div>

                  <div className="task-actions">
                    <select
                      value={task.status}
                      onChange={(e) =>
                        handleStatusChange(task, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>

                    <button onClick={() => handleEdit(task)}>Edit</button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
