import React, { useState } from "react";
import '../App.css';

function Todo() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addTask = () => {
    if (task === "") return;

    if (editIndex !== null) {
  
      const newList = [...list];
      newList[editIndex] = task;
      setList(newList);
      setEditIndex(null);
    } else {
      
      setList([...list, task]);
    }
    setTask("");
  };

  const delTask = (index) => {
    const newList = [...list];
    newList.splice(index, 1);
    setList(newList);
  };

  const editatsk = (index) => {
    setTask(list[index]);   
    setEditIndex(index);    
  };

  return (
    <div className="todo-app">
      <h1>TASK 2: TODO LIST</h1>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="enter task"
      />
      <button className="btn1" onClick={addTask}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      
        {list.map((item, i) => (
          <li key={i}>
            
            {item}
            <button  className="btn1" onClick={() => editatsk(i)}>Edit</button>
            <button className="btn1" onClick={() => delTask(i)}>Del</button>
          </li>
        ))}
     
    </div>
  );
}

export default Todo