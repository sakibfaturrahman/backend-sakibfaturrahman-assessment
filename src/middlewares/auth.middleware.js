const jwt = require("jsonwebtoken");
const config = require("../config");

const auth = (req, res, next) => {
  try {
    const header = req.headers["authorization"];
    if (!header) {
      return res.status(401).json({
        status: "error",
        message: "No token provided in Authorization header",
      });
    }

    const parts = header.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({
        status: "error",
        message: "Invalid token format, expected 'Bearer <token>'",
      });
    }

    const token = parts[1];
    const payload = jwt.verify(token, config.jwt.accessSecret); // ✅ perbaikan di sini!

    req.user = payload;

    next();
  } catch (err) {
    return res.status(401).json({
      status: "error",
      message: "Unauthorized: " + err.message,
    });
  }
};

module.exports = auth;
