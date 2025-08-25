const mongoose = require("mongoose");

const ProjectTaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  task: { type: String, required: true },
  description: { type: String, required: true },
    status: { type: String, enum: ["active", "completed", "pending"]}
}, { timestamps: true });

module.exports = mongoose.model("ProjectTask", ProjectTaskSchema);
