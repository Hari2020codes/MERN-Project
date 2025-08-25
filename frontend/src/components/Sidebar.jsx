import React, { useState } from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleLogout = () => {
  localStorage.removeItem("user");
  window.location.href = "/login"; // Redirect to login
};


  return (
    <div
      style={{
        width: isOpen ? "200px" : "60px",
        height: "100vh",
        background: "#2c3e50",
        color: "white",
        padding: "10px",
        position: "fixed",
        top: 0,
        left: 0,
        transition: "width 0.3s"
      }}
    >
      {/* Toggle button */}
      <button
        onClick={toggleSidebar}
        style={{
          background: "transparent",
          border: "none",
          color: "white",
          cursor: "pointer",
          marginBottom: "20px",
          fontSize: "20px"
        }}
      >
        {isOpen ? "⬅" : "➡"}
      </button>

      <h2 style={{ marginBottom: "30px", display: isOpen ? "block" : "none" }}>MyApp</h2>

      <nav>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: "15px" }}>
            <Link to="/button" style={{ color: "white", textDecoration: "none" }}>
              🏠 {isOpen && "Home"}
            </Link>
          </li>
          <li style={{ marginBottom: "15px" }}>
            <Link to="/form" style={{ color: "white", textDecoration: "none" }}>
              ➕ {isOpen && "Add Project"}
            </Link>
          </li>
          <li style={{ marginBottom: "15px" }}>
            <Link to="/tasks" style={{ color: "white", textDecoration: "none" }}>
              📂 {isOpen && "View Projects"}
            </Link>
          </li>
          <li style={{ marginBottom: "15px" }}>
            <Link to="/users" style={{ color: "white", textDecoration: "none" }}>
              👥 {isOpen && "Users"}
            </Link>
          </li>
          <li style={{ marginBottom: "15px" }}>
            <Link to="/completed" style={{ color: "white", textDecoration: "none" }}>
              ✅ {isOpen && "Completed"}
            </Link>
          </li>
          <li style={{ marginBottom: "15px" }}>
            <Link to="/active" style={{ color: "white", textDecoration: "none" }}>
              🔥 {isOpen && "Active"}
            </Link>
          </li>
          <li style={{ marginBottom: "15px" }}></li>
          <li onClick={handleLogout}>
            <Link to="/login" style={{color:"white"}} >
                🚪 {isOpen && "Logout"}
         </Link> 
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
