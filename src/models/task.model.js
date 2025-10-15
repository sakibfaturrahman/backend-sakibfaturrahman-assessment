const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, index: true },
  description: { type: String },
  status: {
    type: String,
    enum: ["todo", "in_progress", "done"],
    default: "todo",
    index: true,
  },
  priority: {
    type: String,
    enum: ["low", "medium", "high"],
    default: "medium",
    index: true,
  },
  dueDate: {
    type: Date,
    validate: {
      validator: (v) => !v || !isNaN(Date.parse(v)),
      message: (props) => `${props.value} is not a valid date!`,
    },
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

taskSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model("Task", taskSchema);
