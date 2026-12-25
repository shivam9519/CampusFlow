import { useState } from "react";
import TaskCard from "../components/TaskCard";

function Tasks() {

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Prepare Hackathon Poster",
      description: "Design the promotional poster.",
      assignedTo: "Shivam",
      priority: "High",
      status: "Pending",
      deadline: "2027-01-05"
    },
    {
      id: 2,
      title: "Book Auditorium",
      description: "Coordinate with the administration.",
      assignedTo: "Rahul",
      priority: "Medium",
      status: "In Progress",
      deadline: "2027-01-08"
    }
  ]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    assignedTo: "",
    priority: "Medium",
    deadline: ""
  });

  const [filter, setFilter] = useState("All");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // Add a new task
  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      ...formData,
      status: "Pending"
    };

    setTasks((previousTasks) => [
      ...previousTasks,
      newTask
    ]);

    setFormData({
      title: "",
      description: "",
      assignedTo: "",
      priority: "Medium",
      deadline: ""
    });
  };

  // Delete a task
  const deleteTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId)
    );
  };

  // Update task status
  const updateStatus = (taskId, newStatus) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    );
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) =>
    filter === "All" ? true : task.status === filter
  );

  return (
    <div className="tasks-page">

      <div className="tasks-heading">
        <h1>Task Management</h1>
        <p>Create, assign and track your campus tasks.</p>
      </div>

      {/* CREATE TASK FORM */}

      <form className="task-form" onSubmit={handleSubmit}>

        <h2>Create New Task</h2>

        <input
          type="text"
          name="title"
          placeholder="Task title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Task description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="assignedTo"
          placeholder="Assign to"
          value={formData.assignedTo}
          onChange={handleChange}
          required
        />

        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>

        <input
          type="date"
          name="deadline"
          value={formData.deadline}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Create Task
        </button>

      </form>

      {/* TASK FILTER */}

      <div className="task-filter">
        <h2>Your Tasks</h2>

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

      {/* TASK LIST */}

      <div className="tasks-container">

        {filteredTasks.length > 0 ? (

          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={deleteTask}
              onStatusChange={updateStatus}
            />
          ))

        ) : (

          <p>No tasks found.</p>

        )}

      </div>

    </div>
  );
}

export default Tasks;