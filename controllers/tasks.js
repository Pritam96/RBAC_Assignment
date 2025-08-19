const { Task, User } = require("../models");

const createTask = async (req, res) => {
  try {
    const { name, description, taskType, startDate, endDate } = req.body;

    if (!name || !description || !taskType || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "Provide all required fields",
      });
    }

    // Handling non-array / single value / array
    let taskTypeArray = Array.isArray(taskType) ? taskType : [taskType];

    const task = await Task.create({
      name: name.trim(),
      description: description.trim(),
      taskType: taskTypeArray,
      createdBy: req.user.role,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      userId: req.user.id,
    });

    res.status(201).json({
      success: true,
      data: task,
    });
  } catch (error) {
    console.error("Create task error:", error);

    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        success: false,
        message: error.errors.map((err) => err.message).join(", "),
      });
    }

    res.status(500).json({
      success: false,
      message: "Create task failed",
    });
  }
};

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.findAll({
      include: [
        {
          model: User,
          as: "creator",
          attributes: ["id", "name", "email", "role"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    console.error("Get tasks error:", error);
    res.status(500).json({
      success: false,
      message: "Fetch tasks failed",
    });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, taskType, startDate, endDate } = req.body;

    const task = await Task.findByPk(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    const updateData = {};
    if (name) updateData.name = name.trim();
    if (description) updateData.description = description.trim();
    if (taskType) {
      updateData.taskType = Array.isArray(taskType) ? taskType : [taskType];
    }
    if (startDate) updateData.startDate = new Date(startDate);
    if (endDate) updateData.endDate = new Date(endDate);

    await task.update(updateData);

    const updatedTask = await Task.findByPk(id, {
      include: [
        {
          model: User,
          as: "creator",
          attributes: ["id", "name", "email", "role"],
        },
      ],
    });

    res.status(200).json({
      success: true,
      data: updatedTask,
    });
  } catch (error) {
    console.error("Update task error:", error);

    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        success: false,
        message: error.errors.map((err) => err.message).join(", "),
      });
    }

    res.status(500).json({
      success: false,
      message: "Update task failed",
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findByPk(id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }
    await task.destroy();

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error("Delete task error:", error);
    res.status(500).json({
      success: false,
      message: "Delete task failed",
    });
  }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
