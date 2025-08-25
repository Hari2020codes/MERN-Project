import React, { useEffect, useState } from "react";
import axios from "axios";

const CompletedTasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchActiveTasks = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/tasks/status/completed");
        setTasks(res.data);
      } catch (err) {
        console.error("Error fetching active tasks:", err);
      }
    };
    fetchActiveTasks();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Active Tasks</h1>
      
        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Task</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task._id}>
                <td>{task.title}</td>
                <td>{task.task}</td>
                <td>{task.description}</td>
                <td>{task.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      
    </div>
  );
};

export default CompletedTasks;
