import { useRef, useState } from 'react';
import './App.css';

function App() {
  // eslint-disable-next-line no-undef
  const [todos, setTodos] = useState([]);
  const inputRef = useRef()

  const handleClick = () => {
    const text = inputRef.current.value;
    const newItem = {completed: false, text}
    setTodos([...todos, newItem])
    inputRef.current.value = "";
    
  };
  
  const handleItem = (index) =>{
    const newTodos = [...todos]
    // eslint-disable-next-line no-undef
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos)
  }

  const handleDelete = (index) => {
    const newTodos = [...todos]
    newTodos.splice(index, 1)
    setTodos(newTodos)
  }

  return (
    <div className="App">
      <h2>To Do List</h2>
      <div className='container'>
      <ul>
        {todos.map(({ text, completed }, index) =>{
          return (
            <div>
              <li 
                className={completed ? "done" : ""}
                key={index} 
                onClick={() => handleItem(index)}
              >
                {text}
              </li>
              <span onClick={() => handleDelete(index)}>X</span>
            </div>
          );
        })}
      </ul>

      <input ref={inputRef} placeholder="Enter Item ..."/>
      <button onClick={handleClick}>Add</button>
        </div>
    </div>
  );
}

export default App;
