import React, { useEffect, useState, useRef } from "react";
export default function Todolist2() {

    const [tasks, setTasks] = useState(() => {
        try {
          const raw = localStorage.getItem("todo.tasks.v1");
          return raw ? JSON.parse(raw) : [];
        } catch (e) {
          return [];
        }
      });
      
        const [value, setValue] = useState("");
   

      



        /////////////////////////////////////////////////////////

// // import React, { useEffect, useState, useRef } from "react";

// // export default function Todo() {
// //   const [task, setTask] = useState('');
// //   const [tasks, setTasks] = useState([]);

// //   const addTask = () => {
// //     if (task.trim() === '') return;
// //     setTasks([...tasks, task]);
// //     setTask('');
// //   };

// //   return (
// //     <div>
// //       <h2>My To-Do List</h2>
// //       <input
// //         type="text"
// //         placeholder="Enter task"
// //         value={task}
// //         onChange={(e) => setTask(e.target.value)}
// //       />
// //       <button onClick={addTask}>Add</button>
// //       <ul>
// //         {tasks.map((t, index) => (
// //           <li key={index}>{t}</li>
// //         ))}
// //       </ul>
// //     </div>
// //   );
// // }

  
// import React, { useEffect, useState, useRef } from "react";


// export default function TodoApp() {
//   const [tasks, setTasks] = useState(() => {
//     try {
//       const raw = localStorage.getItem("todo.tasks.v1");
//       return raw ? JSON.parse(raw) : [];
//     } catch (e) {
//       return [];
//     }
//   });
//   const [value, setValue] = useState("");
//   const [filter, setFilter] = useState("all"); // all | active | completed
//   const [editingId, setEditingId] = useState(null);
//   const [editingValue, setEditingValue] = useState("");
//   const inputRef = useRef(null);

//   useEffect(() => {
//     localStorage.setItem("todo.tasks.v1", JSON.stringify(tasks));
//   }, [tasks]);

//   useEffect(() => {
//     if (inputRef.current) inputRef.current.focus();
//   }, []);

//   function addTask(e) {
//     e?.preventDefault();
//     const text = value.trim();
//     if (!text) return;
//     const newTask = {
//       id: Date.now().toString(),
//       text,
//       completed: false,
//       createdAt: new Date().toISOString(),
//     };
//     setTasks((t) => [newTask, ...t]);
//     setValue("");
//   }

//   function toggleComplete(id) {
//     setTasks((t) => t.map((x) => (x.id === id ? { ...x, completed: !x.completed } : x)));
//   }

//   function removeTask(id) {
//     setTasks((t) => t.filter((x) => x.id !== id));
//   }

//   function startEdit(task) {
//     setEditingId(task.id);
//     setEditingValue(task.text);
//   }

//   function commitEdit(e) {
//     e?.preventDefault();
//     const text = editingValue.trim();
//     if (!text) {
//       // if empty after edit, delete
//       setTasks((t) => t.filter((x) => x.id !== editingId));
//     } else {
//       setTasks((t) => t.map((x) => (x.id === editingId ? { ...x, text } : x)));
//     }
//     setEditingId(null);
//     setEditingValue("");
//   }

//   function cancelEdit() {
//     setEditingId(null);
//     setEditingValue("");
//   }

//   function clearCompleted() {
//     setTasks((t) => t.filter((x) => !x.completed));
//   }

//   const filtered = tasks.filter((t) => {
//     if (filter === "active") return !t.completed;
//     if (filter === "completed") return t.completed;
//     return true;
//   });

//   const remaining = tasks.filter((t) => !t.completed).length;

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
//       <div className="w-full max-w-xl bg-white rounded-2xl shadow-md p-6">
//         <header className="mb-4">
//           <h1 className="text-2xl font-semibold text-gray-800">To‑Do List</h1>
//           <p className="text-sm text-gray-500 mt-1">Add, edit, complete and filter tasks. Saved in localStorage.</p>
//         </header>

//         <form onSubmit={addTask} className="flex gap-2">
//           <input
//             ref={inputRef}
//             value={value}
//             onChange={(e) => setValue(e.target.value)}
//             className="flex-1 px-4 py-3 rounded-lg border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-200"
//             placeholder="Add a new task and press Enter"
//           />
//           <button
//             type="submit"
//             className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700"
//           >
//             Add
//           </button>
//         </form>

//         <div className="mt-4 flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <button
//               onClick={() => setFilter("all")}
//               className={`px-3 py-1 rounded-full text-sm ${filter === "all" ? "bg-indigo-100 text-indigo-700" : "text-gray-600"}`}
//             >
//               All
//             </button>
//             <button
//               onClick={() => setFilter("active")}
//               className={`px-3 py-1 rounded-full text-sm ${filter === "active" ? "bg-indigo-100 text-indigo-700" : "text-gray-600"}`}
//             >
//               Active
//             </button>
//             <button
//               onClick={() => setFilter("completed")}
//               className={`px-3 py-1 rounded-full text-sm ${filter === "completed" ? "bg-indigo-100 text-indigo-700" : "text-gray-600"}`}
//             >
//               Completed
//             </button>
//           </div>

//           <div className="text-sm text-gray-600">{remaining} remaining</div>
//         </div>

//         <ul className="mt-4 space-y-2">
//           {filtered.length === 0 && (
//             <li className="text-center text-sm text-gray-400 py-6">No tasks to show.</li>
//           )}

//           {filtered.map((task) => (
//             <li key={task.id} className="flex items-center justify-between gap-3 p-3 rounded-lg border border-gray-100 shadow-sm">
//               <div className="flex items-center gap-3 flex-1">
//                 <input
//                   type="checkbox"
//                   checked={task.completed}
//                   onChange={() => toggleComplete(task.id)}
//                   className="w-5 h-5 rounded"
//                 />

//                 {editingId === task.id ? (
//                   <form onSubmit={commitEdit} className="flex-1">
//                     <input
//                       value={editingValue}
//                       onChange={(e) => setEditingValue(e.target.value)}
//                       onBlur={commitEdit}
//                       autoFocus
//                       className="w-full px-3 py-2 rounded-md border border-gray-200 focus:outline-none"
//                     />
//                   </form>
//                 ) : (
//                   <div className="flex flex-col flex-1">
//                     <span className={`text-sm ${task.completed ? "line-through text-gray-400" : "text-gray-800"}`}>
//                       {task.text}
//                     </span>
//                     <small className="text-xs text-gray-400">{new Date(task.createdAt).toLocaleString()}</small>
//                   </div>
//                 )}
//               </div>

//               <div className="flex items-center gap-2">
//                 <button
//                   onClick={() => startEdit(task)}
//                   title="Edit"
//                   className="px-2 py-1 text-sm rounded hover:bg-gray-100"
//                 >
//                   Edit
//                 </button>
//                 <button
//                   onClick={() => removeTask(task.id)}
//                   title="Delete"
//                   className="px-2 py-1 text-sm rounded hover:bg-gray-100 text-red-600"
//                 >
//                   Delete
//                 </button>
//               </div>
//             </li>
//           ))}
//         </ul>

//         <footer className="mt-4 flex items-center justify-between">
//           <div className="text-sm text-gray-600">{tasks.length} total</div>
//           <div className="flex items-center gap-2">
//             <button
//               onClick={() => setTasks((t) => t.map((x) => ({ ...x, completed: true })))}
//               className="px-3 py-1 text-sm rounded hover:bg-gray-100"
//             >
//               Mark all done
//             </button>
//             <button
//               onClick={clearCompleted}
//               className="px-3 py-1 text-sm rounded hover:bg-gray-100 text-red-600"
//             >
//               Clear completed
//             </button>
//           </div>
//         </footer>
//       </div>
//     </div>
//   );
// }



///////////////old to do

// export default function Todolist() {
    
//   return (
//     <div>
      
//   <h1> My To-Do List</h1>
//   <div class="todo-container">
//     <input type="text" id="taskInput" placeholder="Enter a task"/>
//     <button onclick="addTask()">Add</button>

//     <ul id="taskList"></ul>
//   </div>

  
//     </div>
//   )
// }
////////////////////////////to do with css
import React, { useEffect, useState, useRef } from "react";
import "./TodoApp.css"; // Create this CSS file

export default function TodoApp() {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem("todo.tasks.v1");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });
  const [value, setValue] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("todo.tasks.v1", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  function addTask(e) {
    e?.preventDefault();
    const text = value.trim();
    if (!text) return;
    const newTask = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((t) => [newTask, ...t]);
    setValue("");
  }

  function toggleComplete(id) {
    setTasks((t) => t.map((x) => (x.id === id ? { ...x, completed: !x.completed } : x)));
  }

  function removeTask(id) {
    setTasks((t) => t.filter((x) => x.id !== id));
  }

  function startEdit(task) {
    setEditingId(task.id);
    setEditingValue(task.text);
  }

  function commitEdit(e) {
    e?.preventDefault();
    const text = editingValue.trim();
    if (!text) {
      setTasks((t) => t.filter((x) => x.id !== editingId));
    } else {
      setTasks((t) => t.map((x) => (x.id === editingId ? { ...x, text } : x)));
    }
    setEditingId(null);
    setEditingValue("");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditingValue("");
  }

  function clearCompleted() {
    setTasks((t) => t.filter((x) => !x.completed));
  }

  const filtered = tasks.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const remaining = tasks.filter((t) => !t.completed).length;

  return (
    <div className="app-container">
      <div className="todo-box">
        <header>
          <h1>To‑Do List</h1>
          <p>Add, edit, complete and filter tasks. Saved in localStorage.</p>
        </header>

        <form onSubmit={addTask} className="input-row">
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Add a new task and press Enter"
          />
          <button type="submit">Add</button>
        </form>

        <div className="filter-row">
          <div>
            <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>All</button>
            <button className={filter === "active" ? "active" : ""} onClick={() => setFilter("active")}>Active</button>
            <button className={filter === "completed" ? "active" : ""} onClick={() => setFilter("completed")}>Completed</button>
          </div>
          <div>{remaining} remaining</div>
        </div>

        <ul className="task-list">
          {filtered.length === 0 && (
            <li className="empty">No tasks to show.</li>
          )}

          {filtered.map((task) => (
            <li key={task.id}>
              <div className="task-item">
                <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(task.id)} />
                {editingId === task.id ? (
                  <form onSubmit={commitEdit}>
                    <input
                      value={editingValue}
                      onChange={(e) => setEditingValue(e.target.value)}
                      onBlur={commitEdit}
                      autoFocus
                    />
                  </form>
                ) : (
                  <div className="task-text">
                    <span className={task.completed ? "completed" : ""}>{task.text}</span>
                    <small>{new Date(task.createdAt).toLocaleString()}</small>
                  </div>
                )}
              </div>
              <div className="task-actions">
                <button onClick={() => startEdit(task)}>Edit</button>
                <button onClick={() => removeTask(task.id)} className="delete">Delete</button>
              </div>
            </li>
          ))}
        </ul>

        <footer>
          <div>{tasks.length} total</div>
          <div>
            <button onClick={() => setTasks((t) => t.map((x) => ({ ...x, completed: true })))}>Mark all done</button>
            <button onClick={clearCompleted} className="delete">Clear completed</button>
          </div>
        </footer>
      </div>
    </div>
  );
}
