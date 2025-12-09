import React from 'react'

const Todo = ({todos, removeTodo}) => {
  return (
    <div>
        {todos.map((todo, index) => (
            <div key={index}>
              <p data-testid="todo-item">{todo}</p>
              <button onClick={() => removeTodo(index)} data-testid="delete-btn">Delete</button>
            </div>
        ))}
    </div>
  )
}

export default Todo