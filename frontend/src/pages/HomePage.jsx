import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const [counts, setCounts] = useState({
    Total: 0,
    Active: 0,
    Pending: 0,
    Completed: 0
  });
  
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const totalRes = await axios.get("http://localhost:5000/api/tasks/count");
        const statusRes = await axios.get("http://localhost:5000/api/tasks/stats");

        setCounts({
          Total: totalRes.data.count,
          Active:statusRes.data.Active,
            Pending: statusRes.data.Pending,
            Completed: statusRes.data.Completed
        });
      } catch (err) {
        console.error("Error fetching counts:", err);
      }
    };
    fetchCounts();
  }, []);

  const cardStyle = {
    background: "#3498db",
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    width: "200px",
    textAlign: "center",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    marginRight: "20px"
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <div
          style={{ ...cardStyle, background: "#2980b9" }}
          onClick={() => navigate("/tasks")}
        >
          <h2>{counts.Total}</h2>
          <p>Total Projects</p>
        </div>
        
        <div
          style={{ ...cardStyle, background: "#27ae60" }}
          onClick={() => navigate("/active-tasks")}//goes to app.jsx route for active tasks page
        >
          <h2>{counts.Active}</h2>
          <p>Active Projects</p>
        </div>
        <div
          style={{ ...cardStyle, background: "#f39c12" }}
          onClick={() => navigate("/completed-tasks")}
        >
          <h2>{counts.Pending}</h2>
          <p>Pending Projects</p>
        </div>
        <div
          style={{ ...cardStyle, background: "#8e44ad" }}
          onClick={() => navigate("/pending-tasks")}
        >
          <h2>{counts.Completed}</h2>
          <p>Completed Projects</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
//   const cardStyle = {
//     color: "white",
//     padding: "20px",
//     borderRadius: "10px",
//     width: "200px",
//     textAlign: "center",
//     boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
//     cursor: "pointer"
//   };
