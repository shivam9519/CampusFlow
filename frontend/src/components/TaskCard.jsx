function TaskCard({ task, onDelete, onStatusChange }) {
  return (
    <div className="task-card">

      <div className="task-card-header">
        <h3>{task.title}</h3>

        <span className={`task-priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      <p>{task.description}</p>

      <div className="task-details">
        <span>Assigned to: {task.assignedTo}</span>
        <span>Deadline: {task.deadline}</span>
      </div>

      <div className="task-card-footer">

        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <button onClick={() => onDelete(task.id)}>
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;