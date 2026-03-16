import "./Header.css";
import React, { useState } from "react";

const Header = () => {
  const [value, setValue] = useState("");
  const [todos, setTodos] = useState([]);

  function addTodo(e) {
    e.preventDefault();
    if (!value.trim()) return;
    
    const newTodo = { id: Date.now(), text: value };
    setTodos([...todos, newTodo]);
    setValue("");
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
  };

  const editTodo = (id) => {
    const newText = prompt("Edit task:");
    if (newText?.trim()) {
      setTodos(todos.map((item) =>
        item.id === id ? { ...item, text: newText } : item
      ));
    }
  };

  return (
    <header>
      <section>
        <div>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <button onClick={addTodo}>Add</button>
        </div>

        {todos.length > 0 ? (
          <ul>
            {todos.map((item) => (
              <li key={item.id}>
                {item.text}
                <h1>
                    <button onClick={() => editTodo(item.id)} className="Edit">Edit</button>
                    <button onClick={() => deleteTodo(item.id)} className="Delete">Delete</button>
                </h1>
              </li>
            ))}
          </ul>
        ) : (
          <p>No Task yet</p>
        )}
      </section>
    </header>
  );
};

export default Header;
