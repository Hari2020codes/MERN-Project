import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import "./TodoApp.css"; // CSS file
// import ComponentTable from './First1/ComponentTable'
// import Componentsend from './First1/Componentsend'
import Todolist from './First1/Todolist'
import TodoApp from './First1/TodoApp'

function App() {
  const [count, setCount] = useState(0)

  return (
    // <div className='apps'>
     <>
    {/* //   <div>
    //     <a href="https://vite.dev" target="_blank">
    //       <img src={viteLogo} className="logo" alt="Vite logo" />
    //     </a>
    //     <a href="https://react.dev" target="_blank">
    //       <img src={reactLogo} className="logo react" alt="React logo" />
    //     </a>
    //   </div>
    //   <h1>Vite + React</h1>
    //   <div className="card">
    //     <button onClick={() => setCount((count) => count + 1)}>
    //       count is {count}
    //     </button>
    //     <p>
    //       Edit <code>src/App.jsx</code> and save to test HMR
    //     </p>
    //   </div>
    //   <p className="read-the-docs">
    //     Click on the Vite and React logos to learn more
    //   </p> */}

{/* frontend table  */}
{/* <ComponentTable/>
<Componentsend/> */}
{/* <Todolist/> */}
<TodoApp/>
    </>
  )
}

export default App



