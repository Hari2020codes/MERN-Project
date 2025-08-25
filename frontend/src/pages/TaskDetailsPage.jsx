import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const TaskDetailsPage = () => {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTask();
  }, []);

  const fetchTask = async () => {
    try {
        //fetch task by specific id usiong the id from useParams(card)
      const res = await axios.get(`http://localhost:5000/api/tasks/${id}`);
      setTask(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // delete task of specific id
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await axios.delete(`http://localhost:5000/api/tasks/${id}`);
        alert("Task deleted");
        navigate("/tasks");
      } catch (err) {
        console.error(err);
        alert("Error deleting task");
      }
    }
  };

  // edit task (basic inline form for now)
//   const handleEdit = async () => {
//     const newTitle = prompt("Enter new title", task.title);
//     const newTask = prompt("Enter new task", task.task);
//     const newDescription = prompt("Enter new description", task.description);


//     if (newTitle && newTask && newDescription) {
//       try {
//         await axios.put(`http://localhost:5000/api/tasks/${id}`, {
//           title: newTitle,
//           task: newTask,
//           description: newDescription
//         });
//         alert("Task updated");
//         fetchTask(); // reload updated data
//       } catch (err) {
//         console.error(err);
//         alert("Error updating task");
//       }
//     }
//   };

  if (!task) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Task Details</h2>
      <p><strong>Title:</strong> {task.title}</p>
      <p><strong>Task:</strong> {task.task}</p>
      <p><strong>Description:</strong> {task.description}</p>
        <p><strong>Status:</strong> {task.status}</p>

      {/* <button onClick={handleEdit} style={{ marginRight: "10px" }}>
        Edit
      </button> */}
      <button   onClick={() => navigate(`/tasks/${id}/edit`)} style={{ marginRight: "10px" }}>
      Edit
     </button>

      <button onClick={handleDelete} style={{ backgroundColor: "red", color: "white", marginRight: "10px" }}>
        Delete
      </button>
      <button onClick={() => navigate("/tasks")}>
        Back to Task List
      </button>
          

    </div>
  );
};

export default TaskDetailsPage;
