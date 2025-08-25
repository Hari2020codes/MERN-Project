import React from "react";
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import MyButton from "./pages/MyButton";
import FormPage from "./pages/FormPage";
import TaskListPage from "./pages/TaskListPage";
import TaskDetailsPage from "./pages/TaskDetailsPage";
import EditTaskPage from "./pages/EditTaskPage";
import ActiveTasks from "./pages/Taskfilteractive";
import CompletedTasks from "./pages/Taskfiltercompleted";
import PendingTasks from "./pages/Taskfilterpending";
import RegistrationPage from "./pages/RegistrationPage";
import LoginPage from "./pages/LoginPage";


import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";

// placeholder pages
const ButtonPage = () => <div><h1>Home</h1><MyButton label="Go to Form Page" to="/form" /></div>;
const UsersPage = () => <h1>Users Page (Coming Soon)</h1>;
const CompletedPage = () => <h1>Completed Projects (Coming Soon)</h1>;
const ActivePage = () => <h1>Active Projects (Coming Soon)</h1>;

function App() {
  return (
    <div>
      

    <BrowserRouter>
          
      <Routes>
        {/*  Define routes and wrap with Layout for sidebar in wach page */}
         <Route path="/button" element={<Layout><ButtonPage />  <HomePage/></Layout>} />
        <Route path="/form" element={<Layout><FormPage /></Layout>} />
        <Route path="/tasks" element={<Layout><TaskListPage /></Layout>} />
        <Route path="/tasks/:id" element={<Layout><TaskDetailsPage /></Layout>} />
         <Route path="/tasks/:id/edit" element={<Layout><EditTaskPage /></Layout>} />
        <Route path="/users" element={<Layout><UsersPage /></Layout>} />
        <Route path="/completed" element={<Layout><CompletedPage /></Layout>} />
        <Route path="/active" element={<Layout><ActivePage /></Layout>} />
       <Route path="/active-tasks" element={<ActiveTasks />} />
         <Route path="/completed-tasks" element={<CompletedTasks />} />
            <Route path="/pending-tasks" element={<PendingTasks />} />

             <Route path="/register" element={<RegistrationPage />} />
               <Route path="/login" element={<LoginPage />} />
          
       
       
       
      

      </Routes>
        
    </BrowserRouter>
    </div>
  );
}



export default App;
