import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditTaskPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    task: "",
    description: ""
  });

  useEffect(() => {
    fetchTask();
  }, []);

  const fetchTask = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/tasks/${id}`);
      setFormData(res.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching task data");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/tasks/${id}`, formData);
      alert("Task updated!");
      navigate(`/tasks/${id}`); // go back to details page
    } catch (err) {
      console.error(err);
      alert("Error updating task");
    }
  };

  const handleCancel = () => {
    navigate(`/tasks/${id}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Task</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title: </label>
          <input type="text" name="title" value={formData.title} 
            onChange={handleChange} required  />
        </div>

        <div>
          <label>Task: </label>
          <input type="text" name="task" value={formData.task} 
            onChange={handleChange}  required />
        </div>

        <div>
          <label>Description: </label>
          <textarea  name="description" value={formData.description} 
            onChange={handleChange} required />
        </div>
        <div>
            <label>Status: </label>
            <select name="status" value={formData.status} onChange={handleChange} required>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
            </select>
        </div>

        <br />
        <button type="submit">Save Changes</button>
        <button type="button"  onClick={handleCancel} style={{ marginLeft: "10px" }}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default EditTaskPage;
