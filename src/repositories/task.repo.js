const User = require("../models/user.model");
const Task = require("../models/task.model");

const createTask = (data) => new Task(data).save();

const getById = (id) =>
  Task.findById(id).populate({
    path: "owner",
    select: "name email",
    strictPopulate: false,
  });

const updateById = (id, data) =>
  Task.findByIdAndUpdate(id, data, { new: true });

const deleteById = (id) => Task.findByIdAndDelete(id);

const find = async ({
  filters = {},
  page = 1,
  limit = 10,
  sort = { createdAt: -1 },
}) => {
  const skip = (page - 1) * limit;
  const query = Task.find(filters).sort(sort).skip(skip).limit(limit).populate({
    path: "owner",
    select: "name email",
    strictPopulate: false,
  });

  const [items, total] = await Promise.all([
    query.exec(),
    Task.countDocuments(filters),
  ]);

  return { items, total, page, limit };
};

module.exports = { createTask, getById, updateById, deleteById, find };
