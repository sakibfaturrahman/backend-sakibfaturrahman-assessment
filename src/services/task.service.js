const taskRepo = require("../repositories/task.repo");

const createTask = async (data) => {
  return taskRepo.createTask(data);
};

const getTask = (id) => taskRepo.getById(id);

const updateTask = (id, data) => taskRepo.updateById(id, data);

const deleteTask = (id) => taskRepo.deleteById(id);

const listTasks = (filters, page, limit, sort) =>
  taskRepo.find({ filters, page, limit, sort });

module.exports = { createTask, getTask, updateTask, deleteTask, listTasks };
