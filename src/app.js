const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

const rateLimiter = require("./middlewares/rate.middleware");
const routes = require("./routes");
const connectDB = require("./config/database");

dotenv.config(); // load .env lebih awal

const app = express();

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());
app.use(rateLimiter);
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

app.use("/api", routes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message || "Internal error" });
});

connectDB().then(() => {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Yeay!, Server aktif di http://localhost:${PORT}`);
  });
});

module.exports = app;
