import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const FormPage = () => {
  const [formData, setFormData] = useState({
    title: "",
    task: "",
    description: "",
    status: "active" 
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/tasks", formData);
      alert("Task saved!");
      navigate("/tasks");
    } catch (err) {
      console.error(err);
      alert("Error saving task");
    }
  };

  const handleCancel = () => {
    navigate("/button");
  };

  // Styles
  const pageStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f0f2f5",
  };

  const containerStyle = {
    width: "100%",
    maxWidth: "600px",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
    fontFamily: "Arial, sans-serif"
  };

  const formGroupStyle = {
    display: "flex",
    flexDirection: "column",
    marginBottom: "15px"
  };

  const labelStyle = {
    marginBottom: "5px",
    fontWeight: "bold",
    fontSize: "14px",
    color: "#333"
  };

  const inputStyle = {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const textareaStyle = {
    ...inputStyle,
    resize: "vertical",
    minHeight: "80px"
  };

  const selectStyle = {
    ...inputStyle
  };

  const buttonStyle = {
    padding: "10px 20px",
    fontSize: "14px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#007bff",
    color: "#fff",
    transition: "background-color 0.2s"
  };

  const cancelButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#6c757d",
    marginLeft: "10px"
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#007bff" }}>Create New Task</h2>
        <form onSubmit={handleSubmit}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>Title:</label>
            <input 
              type="text" 
              name="title" 
              value={formData.title} 
              onChange={handleChange} 
              required 
              style={inputStyle} 
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Task:</label>
            <input 
              type="text" 
              name="task" 
              value={formData.task} 
              onChange={handleChange} 
              required 
              style={inputStyle} 
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Description:</label>
            <textarea 
              name="description"  
              value={formData.description} 
              onChange={handleChange} 
              required 
              style={textareaStyle} 
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Status:</label>
            <select 
              name="status" 
              value={formData.status} 
              onChange={handleChange} 
              required 
              style={selectStyle}
            >
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <button type="submit" style={buttonStyle}>Submit</button>
            <button type="button" onClick={handleCancel} style={cancelButtonStyle}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormPage;
