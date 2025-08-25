const express = require("express");
const router = express.Router();
const ProjectTask = require("../models/ProjectTask");

// GET: fetch all tasks for list page
router.get("/", async (req, res) => {
  try {
    const tasks = await ProjectTask.find().sort({ createdAt: -1 }); // latest first
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET: fetch total count of tasks for dashboard for HomePage.jsx also after using '/' (backend api) of projectlist
router.get("/count", async (req, res) => {
  try {
    //after fetching from db using '/' api, count documents in the collection
    const count = await ProjectTask.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Dashboard stats route in home page
// GET: fetch count of tasks by status for dashboard for HomePage.jsx
router.get("/stats", async (req, res) => {
  try {
    const Total = await ProjectTask.countDocuments();
    const Active = await ProjectTask.countDocuments({ status: "active" });
    const Pending = await ProjectTask.countDocuments({ status: "pending" });
    const Completed = await ProjectTask.countDocuments({ status: "completed" });

    res.json({ Total, Active, Pending, Completed });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// ////////////////////////Alternative: If you want to keep separate routes, fix them like this:
router.get("/status/active", async (req, res) => {
  try {
    const tasks = await ProjectTask.find({ status: "active" }); 
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get("/status/completed", async (req, res) => {
  try {
    const tasks = await ProjectTask.find({ status: "active" }); 
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get("/status/completed", async (req, res) => {
  try {
    const tasks = await ProjectTask.find({ status: "active" }); 
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
/////////////////////////////////////////////////////////////////////////


// ✅ Get tasks by status id for filtering in TaskFilterPage.jsx
router.get("/status/:status", async (req, res) => {
  try {
    const tasks = await ProjectTask.find({ status: req.params.status });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// GET: fetch one task by ID for details page and edit
router.get("/:id", async (req, res) => {
  try {
    const task = await ProjectTask.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// DELETE: remove a task by ID for list page and details page
router.delete("/:id", async (req, res) => {
  try {
    const task = await ProjectTask.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT: update task by ID for edit and updation from details page
router.put("/:id", async (req, res) => {
  try {
    const { title, task, description,status } = req.body;
    const updatedTask = await ProjectTask.findByIdAndUpdate(
      req.params.id,
      { title, task, description, status },
      { new: true }
    );
    if (!updatedTask) return res.status(404).json({ message: "Task not found" });
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// POST: create new task for form page
router.post("/", async (req, res) => {
  try {
    //gets title, task, description from req.body
    const {pid, title, task, description, status } = req.body;
    //save to db , we can also use axios.post in frontend
    const newTask = new ProjectTask({ pid,title, task, description, status });
    await newTask.save();
    res.status(201).json({ message: "Task created", task: newTask });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
        