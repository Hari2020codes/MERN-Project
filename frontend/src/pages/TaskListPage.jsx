
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link, useLocation } from "react-router-dom";

const TaskListPage = () => {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  ////pass location from home page cards to tasklistpage to filter tasks by status
   const location = useLocation();
     // get status from query param
  const queryParams = new URLSearchParams(location.search);
  const statusFilter = queryParams.get("status");


  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
        //the endpoint is defined in backend/routes/projectTasks.js
        //gets tasks from fetching function response from route/projectTasks.js
      const res = await axios.get("http://localhost:5000/api/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };
  //fetch tasks based on status filter from query param
  useEffect(() => {
    const fetchTasks2 = async () => {
      try {
        let url = "http://localhost:5000/api/tasks";
        if (statusFilter) {
          url = `http://localhost:5000/api/tasks/status/${statusFilter}`;
        }
        const res = await axios.get(url);
        setTasks(res.data);
      } catch (err) {
        console.error("Error fetching tasks:", err);
      }
    };
    fetchTasks2();
  }, [statusFilter]);

  // delete task
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        //the id from fetching and displaying tasks, id from each task passed with each delete button
        //gets task id from argument after clicking delete button
        //the endpoint is defined in backend/routes/projectTasks.js for delete function and gets the response message
        await axios.delete(`http://localhost:5000/api/tasks/${id}`);
        setTasks(tasks.filter((task) => task._id !== id)); // remove deleted task from UI
      } catch (err) {
        console.error(err);
        alert("Error deleting task");
      }
    }
  };

  return (
    <div>
           <button onClick={() => navigate("/button")} style={{ marginLeft: "10px", color: "white", background:"green"  }}>
        Back to Home Page
      </button>

    <div style={{ padding: "20px" }}>
      <h2>All Project Tasks</h2>
      <button onClick={() => navigate("/form")}>+ Add Task</button>
   

      <ul style={{ marginTop: "20px" }}>
        {tasks.map((task) => (
          <li key={task._id} style={{ marginBottom: "15px", listStyle: "none" }}>
           <strong>Title:</strong>{" "}
              <span style={{ color: "blue", textDecoration: "underline", cursor: "pointer" }}
                 onClick={() => navigate(`/tasks/${task._id}`)}
              >
                 {task.title}
              </span>

            <strong>Task:</strong> {task.task} <br />
            <strong>Description:</strong> {task.description} <br />
            <strong>Status:</strong> {task.status} <br />
            <button 
              onClick={() => handleDelete(task._id)} 
              style={{ marginTop: "5px", backgroundColor: "red", color: "white", border: "none", padding: "5px 10px", cursor: "pointer" }}
            >
              Delete
            </button>
            <hr />
            
          </li>
        ))}
      </ul>
    </div>
    </div>
  );
};

export default TaskListPage;
