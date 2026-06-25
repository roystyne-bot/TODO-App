import { useState } from "react";
import "./todoInput.css";

export default function TodoInput({ todos, setTodos }) {
  const [inputText, setInputText] = useState(" ");
  const [dateText, setDateText] = useState(" ");

  function setInputTextValue(event) {
    setInputText(event.target.value);
  }

  function setInputDateValue(event){
    setDateText(event.target.value)
  }

  function addTodo() {
    const newTodo = [
      ...todos,
      {
        id: crypto.randomUUID(),
        title: inputText,
        date: dateText,
        completed: false,
      },
    ];
    setTodos(newTodo);

    setInputText("");
    setDateText("");
  }

  return (
    <>
      <div className="todo-input-container">
        <input
          type="text"
          placeholder="Add your task"
          className="todo-input-field"
          onChange={setInputTextValue}
        />
         <input
          type="date"
          className="todo-date-input-field"
          onChange={setInputDateValue}
        />
        <button className="todo-add-button" onClick={addTodo}>
          Add
        </button>
      </div>
    </>
  );
}
