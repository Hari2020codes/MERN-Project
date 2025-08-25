import React, { useState, useEffect } from 'react';


export default function Todo() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

//   const [filter, setFilter] = useState("all");

//   // Load tasks from localStorage when component mounts
//   useEffect(() => {
//     const storedTasks = localStorage.getItem('tasks');
//     if (storedTasks) {
//       setTasks(JSON.parse(storedTasks));
//     }
//   }, []);

//   // Save tasks to localStorage whenever tasks change
//   useEffect(() => {
//     localStorage.setItem('tasks', JSON.stringify(tasks));
//   }, [tasks]);


////add task button

  const addTask = () => {
    if (task.trim() === '') return;
    setTasks([...tasks, task]);
    setTask('');
  };

//   delete button function

  function removeTask(id) {
    setTasks((t) => t.filter((x) => x.id !== id));
  }

  return (
    <div className='todo'>
      <h2>My To-Do List</h2>
      <input className='input1'
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button className='b1' onClick={addTask}>Add</button>
      <ul>
        {tasks.map((t, index) => (
          <li key={index}>{t}</li>
        ))}
      </ul><br></br>
       <button onClick={() => removeTask(task.id)} className="delete">Delete</button>
    </div>
  );
}

