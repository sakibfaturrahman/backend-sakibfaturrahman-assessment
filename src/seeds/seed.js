const mongoose = require("mongoose");
const config = require("../config");
const bcrypt = require("bcrypt");
const User = require("../models/user.model");
const Task = require("../models/task.model");

(async function seed() {
  try {
    await mongoose.connect(config.mongoURI);
    console.log("Connected for seeding");

    // create admin if not exists
    const email = "admin@example.com";
    let admin = await User.findOne({ email });
    if (!admin) {
      const hashed = await bcrypt.hash("password123", 10);
      admin = await User.create({
        name: "Admin",
        email,
        password: hashed,
        role: "Admin",
      });
      console.log("Admin created", admin.email);
    }

    // create sample tasks
    const count = await Task.countDocuments();
    if (count === 0) {
      await Task.create([
        {
          title: "First task",
          description: "Sample",
          owner: admin._id,
          priority: "high",
        },
        { title: "Second task", description: "Sample 2", owner: admin._id },
      ]);
      console.log("Sample tasks created");
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
