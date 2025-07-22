const mongoose = require("mongoose");

const TaskSchema = mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  taskType: {
    type: String,
    enum: ["a-task", "b-task", "c-task", "d-task", "e-task"],
  },
  createdBy: { type: String, enum: ["super-admin", "admin", "manager"] },
  startDate: { type: Date },
  endDate: { type: Date },
});

export const Task = mongoose.model(TaskSchema, "Task");
