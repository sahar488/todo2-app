import React from "react";
import AddAtask from "./components/AddAtask";
import TaskList from "./components/TaskList";

function App() {
  return (
    <div>
      <h1>My ToDo App</h1>
      <AddAtask />
      <TaskList />
    </div>
  );
}

export default App;