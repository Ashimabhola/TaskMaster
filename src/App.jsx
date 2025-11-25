import { useState } from 'react';
import Header from "./component/Header";
import Footer from "./component/Footer";
import Taskform from "./component/Taskform";
import Tasklist from "./component/Tasklist";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");

  function addTask(title, description, priority) {
    const newTask = {
      id: Date.now(),
      title,
      description,
      priority,
      isCompleted: false
    };
    setTasks(prev => [...prev, newTask]);
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id));
  }

  function toggleComplete(id) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  }

  // Filter Logic
  const filteredTasks = tasks.filter(task => {
    if (filter === "Active") return !task.isCompleted;
    if (filter === "Completed") return task.isCompleted;
    return true; // All
  });

  return (
    <>
      <Header />

      <main className="container">
        <Taskform addTask={addTask} />

  <div className="task-list">

    <div className="filters">
      {["All", "Active", "Completed"].map(btn => (
        <button
          key={btn}
          className={filter === btn ? "active-filter" : ""}
          onClick={() => setFilter(btn)}
        >
          {btn}
        </button>
      ))}
    </div>
    <Tasklist
      tasks={filteredTasks}
      deleteTask={deleteTask}
      toggleComplete={toggleComplete}
    ></Tasklist>
    </div>
  </main>

      <Footer />
    </>
  );
}

export default App;
