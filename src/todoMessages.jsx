
import { useEffect, useState } from 'react'
import TodoMessage from './todoMessage.jsx';
import './todoMessages.css'

export default function TodoMessages({ todos, deleteTask, validateTodo, filter }) {
    const [animate, setAnimate] = useState(false)

    useEffect(() => {
        // trigger a brief animation whenever the displayed todos change (filter or data)
        setAnimate(true)
        const t = setTimeout(() => setAnimate(false), 220)
        return () => clearTimeout(t)
    }, [todos, filter])

    return (
        <>
        <div className={`todo-message-container ${animate ? 'fade-in' : ''}`}>
          {todos.map((todo) => (
            <TodoMessage
             key={todo.id}
             todo={todo}
             validateTodo={validateTodo}
             deleteTask={deleteTask}
           />   
          ))}
        </div>
      </>
    );
}