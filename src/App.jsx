import { useState, useEffect } from 'react'
import TodoInput from './todoInput.jsx'
import TodoMessages from './todoMessages.jsx'
import { EventTaskBar } from './eventTaskBar.jsx'
import { ProgressBar } from './progressBar.jsx'
import './App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos')
    return savedTodos ? JSON.parse(savedTodos) : [
      { id: 1, title: 'Learn React', completed: false , date: '1/27/2026'},
      { id: 2, title: 'Build a Todo App', completed: false, date: '1/28/2026' },
    ]
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const [filter, setFilter] = useState('all')
  const [completedTasks, setCompletedTasks] = useState([])
  const [pendingTasks, setPendingTasks] = useState([])

  useEffect(() => {
    setCompletedTasks(todos.filter(t => t.completed))
    setPendingTasks(todos.filter(t => !t.completed))
  }, [todos])

   function validateTodo(id){
        setTodos(prev => 
            prev.map(todo => 
                todo.id === id ? { ...todo, completed: !todo.completed} : todo
            )
        )
    }

    function deleteTask(id){
        setTodos(prev => prev.filter(todo => todo.id !== id))
    }
  
  return (
    <>
     <h1>Coldy Todo</h1>
     <div className="app-container">
     <ProgressBar total={todos.length} completed={completedTasks.length} />
     <TodoInput
      todos={todos}
      setTodos={setTodos}
     />
     <EventTaskBar filter={filter} setFilter={setFilter} counts={{ all: todos.length, completed: completedTasks.length, pending: pendingTasks.length }} />
     <div className="todo-list">
      <TodoMessages todos={filter === 'all' ? todos : filter === 'completed' ? completedTasks : pendingTasks} validateTodo={validateTodo} deleteTask={deleteTask} filter={filter} />
     </div>
     </div>
    </>
  )
}

export default App;
