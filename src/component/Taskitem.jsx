function TaskItem({ task, deleteTask, toggleComplete }) {
  return (
    <div className={`task-item ${task.isCompleted ? "done" : ""}`}>
      <input
        type="checkbox"
        checked={task.isCompleted}
        onChange={() => toggleComplete(task.id)}
      />
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <span className={`tag ${task.priority.toLowerCase()}`}>{task.priority}</span>
      <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
    </div>
  );
}

export default TaskItem;
