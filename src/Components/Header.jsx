import "./Header.css";
import React, { useState } from "react";

const Header = () => {
  const [value, setValue] = useState("");
  const [todos, setTodos] = useState([]);
  const [mom, setMom] = useState(false);
  console.log(todos);

  function addTodo(e) {
    e.preventDefault();
    if (!value.trim()) return;
    setTodos([...todos, value]);
    
    setMom(true);
    setTodos([...todos, value]);

    setValue("");
  }

const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
        setTodos(newTodos);
    };
const editTodo = (index) => {
        setValue(todos[index]);
        deleteTodo(index);
    };


  return (
    <>
      <header>
        <section>
          <div>
            <input
              type="text"
              placeholder=" Enter your task"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <button onClick={addTodo}>Add</button>
          </div>
          <button className="editBtn" onClick={() => editTodo(index)}>
    <img className="imgSide1" src="https://img.icons8.com/?size=48&id=7LhMaNDFgoYK&format=png" alt="edit" />
        </button>
          {mom ? (
            <ul>
              {todos.map((item) => (
                <li>{item}</li>
              ))}
            </ul>
          ) : (
            <p>No Task yet</p>
          )}
        </section>
        


<button className="editBtn" onClick={() => editTodo(index)}>
    <img className="imgSide1" src="https://img.icons8.com/?size=48&id=7LhMaNDFgoYK&format=png" alt="edit" />
        </button>
                                <button className="delectBtn" onClick={() => deleteTodo(index)}>
                                <img className="imgSide" src="https://img.icons8.com/?size=50&id=11767&format=png" alt="delete" />
                                </button>
      </header>
    </>
  );
};

export default Header;
