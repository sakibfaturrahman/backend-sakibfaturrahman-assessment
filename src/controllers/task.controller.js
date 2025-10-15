const { validationResult } = require("express-validator");
const taskService = require("../services/task.service");

const create = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: "error",
        message: "Validation failed",
        errors: errors.array(),
      });
    }

    const payload = {
      ...req.body,
      owner: req.user.sub,
    };

    const task = await taskService.createTask(payload);

    res.status(201).json({
      status: "success",
      message: "Task created successfully",
      data: task,
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message || "Failed to create task",
    });
  }
};

const get = async (req, res) => {
  try {
    const task = await taskService.getTask(req.params.id);

    if (!task) {
      return res.status(404).json({
        status: "error",
        message: "Task not found",
      });
    }

    res.status(200).json({
      status: "success",
      message: "Task retrieved successfully",
      data: task,
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message || "Failed to retrieve task",
    });
  }
};

const update = async (req, res) => {
  try {
    const task = await taskService.updateTask(req.params.id, req.body);

    if (!task) {
      return res.status(404).json({
        status: "error",
        message: "Task not found",
      });
    }

    res.status(200).json({
      status: "success",
      message: "Task updated successfully",
      data: task,
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message || "Failed to update task",
    });
  }
};

const remove = async (req, res) => {
  try {
    const deleted = await taskService.deleteTask(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        status: "error",
        message: "Task not found",
      });
    }

    res.status(200).json({
      status: "success",
      message: "Task deleted successfully",
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message || "Failed to delete task",
    });
  }
};

const list = async (req, res) => {
  try {
    const { status, priority, owner, page = 1, limit = 10 } = req.query;
    const filters = {};

    if (status) filters.status = status;
    if (priority) filters.priority = priority;
    if (owner) filters.owner = owner;

    const data = await taskService.listTasks(
      filters,
      parseInt(page),
      parseInt(limit),
      { createdAt: -1 }
    );

    res.status(200).json({
      status: "success",
      message: "Tasks retrieved successfully",
      data,
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message || "Failed to list tasks",
    });
  }
};

module.exports = { create, get, update, remove, list };
