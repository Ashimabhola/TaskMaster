import Taskitem from "./Taskitem";

function TaskList({ tasks, deleteTask, toggleComplete }) {
  return (
    <div className="task-list">
      {tasks.length === 0 && <p>No tasks yet...</p>}
      {tasks.map((task) => (
        <Taskitem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
        ></Taskitem>
      ))}
    </div>
  );
}
export default TaskList;
