const Task = require("../models/Task");

const createTask = async (req, res) => {
  try {
    const { name, description, taskType, startDate, endDate } = req.body;

    if (!name || !description || !taskType || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "Provide all required fields",
      });
    }

    if (
      !["a-task", "b-task", "c-task", "d-task", "e-task"].includes(
        taskType.trim()
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid task type",
      });
    }

    const task = await Task.create({
      name: name.trim(),
      description: description.trim(),
      taskType: taskType.trim(),
      createdBy: req.user.role,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
    });

    res.status(201).json({
      success: true,
      data: task,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      error: "Create task failed",
    });
  }
};

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find();

    res.status(200).json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Fetch tasks failed",
    });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, taskType, startDate, endDate } = req.body;

    const task = await Task.findByIdAndUpdate(
      id,
      {
        ...(name && { name: name.trim() }),
        ...(description && { description: description.trim() }),
        ...(taskType && { taskType: taskType.trim() }),
        ...(startDate && { startDate: new Date(startDate) }),
        ...(endDate && { endDate: new Date(endDate) }),
      },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Update task failed",
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Delete task failed",
    });
  }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
