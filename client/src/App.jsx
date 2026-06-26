import { useEffect, useState } from "react";
import api from "./services/api";

import Navbar from "./components/Navbar/Navbar";
import DashboardStats from "./components/Dashboard/DashboardStats";
import TaskList from "./components/Task/TaskList";
import Modal from "./components/UI/Modal";
import Login from "./pages/Login";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [tasks, setTasks] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "Pending",
  });

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Open Edit Modal
  const editTask = (task) => {
    setForm({
      title: task.title,
      description: task.description,
      status: task.status,
    });

    setEditingId(task._id);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  // Add or Update Task
  const saveTask = async () => {
    if (!form.title || !form.description) return;

    try {
      if (isEditing) {
  const res = await api.put(`/tasks/${editingId}`, form);

  setTasks(
    tasks.map((task) =>
      task._id === editingId ? res.data : task
    )
  );

  setEditingId(null);
  setIsEditing(false);

  setForm({
    title: "",
    description: "",
    status: "Pending",
  });

  setIsModalOpen(false);

  return;
} else {
        await api.post("/tasks", form);
      }

      // Refresh tasks from MongoDB
      await fetchTasks();

      // Reset form
      setForm({
        title: "",
        description: "",
        status: "Pending",
      });

      setEditingId(null);
      setIsEditing(false);
      setIsModalOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);

      // Refresh tasks
      await fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  if (!loggedIn) {
  return <Login onLogin={() => setLoggedIn(true)} />;
}

  return (
    <div className={darkMode ? "min-h-screen bg-gray-900 text-white" : "min-h-screen bg-gray-100"}>
      <Navbar
  darkMode={darkMode}
  setDarkMode={setDarkMode}
  onAddTask={() => {
    setIsEditing(false);
    setEditingId(null);

    setForm({
      title: "",
      description: "",
      status: "Pending",
    });

    setIsModalOpen(true);
  }}
/>

      <div className="max-w-7xl mx-auto p-8">
        <DashboardStats tasks={tasks} />

        <TaskList
  tasks={tasks}
  onDelete={deleteTask}
  onEdit={editTask}
  darkMode={darkMode}
/>
      </div>

      <Modal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  darkMode={darkMode}
>
        <h2 className="text-3xl font-bold mb-6">
          {isEditing ? "Edit Task" : "Add New Task"}
        </h2>

        <div className="space-y-4">
          <input
  name="title"
  value={form.title}
  onChange={handleChange}
  placeholder="Task Title"
  className={`w-full p-3 rounded-lg border ${
    darkMode
      ? "bg-gray-700 text-white border-gray-600 placeholder-gray-400"
      : "bg-white text-black border-gray-300"
  }`}
/>

          <textarea
  name="description"
  value={form.description}
  onChange={handleChange}
  placeholder="Description"
  className={`w-full p-3 rounded-lg border ${
    darkMode
      ? "bg-gray-700 text-white border-gray-600 placeholder-gray-400"
      : "bg-white text-black border-gray-300"
  }`}
/>

          <select
  name="status"
  value={form.status}
  onChange={handleChange}
  className={`w-full p-3 rounded-lg border ${
    darkMode
      ? "bg-gray-700 text-white border-gray-600"
      : "bg-white text-black border-gray-300"
  }`}
>
  <option>Pending</option>
  <option>In Progress</option>
  <option>Completed</option>
</select>

          <div className="flex justify-end gap-4">
            <button
              onClick={() => setIsModalOpen(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              onClick={saveTask}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              {isEditing ? "Update Task" : "Add Task"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default App;