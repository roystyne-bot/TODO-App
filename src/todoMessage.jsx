import './todoMessage.css'

export default function TodoMessage({ todo, deleteTask, validateTodo }){

   
    
    return (
        <div className="todo-message">
            <input 
            type="checkbox"
            onChange={() => validateTodo(todo.id)}
             />
            <span className="todo-title">{todo.title}</span>
             <span className="todo-date">{todo.date}</span>
            <span className={todo.completed ? 'completed' : 'pending'} on>{todo.completed ? 'completed' : 'pending'}</span>
            <span className="todo-delete"
            onClick={() => deleteTask(todo.id)}>🗑️</span>
        </div>
    );
}