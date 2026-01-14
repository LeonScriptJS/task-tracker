import { useState } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";


function App() {
  const [tasks, setTasks] = useState([]);


  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text,
      completed: false
    };


    setTasks([...tasks, newTasks]);
  }


  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }


  function toggleTask(id) {
    setTasks(
      tasks.map(task =>
        tasks.id === id
        ? { ...task, completed: !task.completed }
        : task

      )
    );
  }


  return (
    <div>
      <h1>Task Tracker</h1>
      <AddTask onAdd={addTask} />

      <TaskList
      tasks={tasks}
      onDelete={deleteTask}
      onToggle={toggleTask}
      />
    </div>
  );

}



export default App;