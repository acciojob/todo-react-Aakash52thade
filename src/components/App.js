import React, {useState} from "react";
import './../styles/App.css';
import Todo from './Todo.js'

const App = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const handleChange = (e) => {
   const value = e.target.value;  // Keep original value (don't trim here)
   setTask(value);      
}

  const addTask = () => {
  if(task.trim().length >= 1){  // ✅ Check trimmed value
     setTodos([...todos, task.trim()])  // ✅ Add trimmed value
     setTask("")
  }
}

  const removeTodo = (index) => {
     const updateData = todos.filter((_, i) => i !== index)
     setTodos(updateData);
  }

  return (
    <div>
        <h1>To-do List</h1>

        <input
          type="text"
          name="task"
          value={task}
          placeholder="add Todo"
          onChange={handleChange}
          data-testid="todo-input"
        />
        <button onClick={addTask} data-testid="add-todo-btn">Add Todo</button>

        <Todo todos={todos} removeTodo={removeTodo}/>
    </div>
  )
}

export default App