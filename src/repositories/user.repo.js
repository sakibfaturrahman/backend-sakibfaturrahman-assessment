const User = require("../models/user.model");

const createUser = async (data) => {
  const user = new User(data);
  return user.save();
};

const findByEmail = (email) => User.findOne({ email });
const findById = (id) => User.findById(id);

module.exports = { createUser, findByEmail, findById };
