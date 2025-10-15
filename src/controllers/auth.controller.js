const { validationResult } = require("express-validator");
const authService = require("../services/auth.service");

// === REGISTER / SIGNUP ===
const signup = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: "error",
        message: "Validation failed",
        errors: errors.array(),
      });
    }

    const user = await authService.signup(req.body);

    res.status(201).json({
      status: "success",
      message: "User registered successfully",
      data: {
        id: user._id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message || "Registration failed",
    });
  }
};

// === LOGIN ===
const login = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: "error",
        message: "Validation failed",
        errors: errors.array(),
      });
    }

    const { accessToken, refreshToken, user } = await authService.login(
      req.body
    );

    res.status(200).json({
      status: "success",
      message: "Login successful",
      data: {
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
        tokens: {
          accessToken,
          refreshToken,
        },
      },
    });
  } catch (err) {
    res.status(401).json({
      status: "error",
      message: err.message || "Login failed",
    });
  }
};

// === REFRESH TOKEN ===
const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const data = await authService.refresh(refreshToken);

    res.status(200).json({
      status: "success",
      message: "Access token refreshed successfully",
      data,
    });
  } catch (err) {
    res.status(401).json({
      status: "error",
      message: err.message || "Invalid refresh token",
    });
  }
};

// === LOGOUT ===
const logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    await authService.revokeRefreshToken(refreshToken);

    res.status(200).json({
      status: "success",
      message: "Logged out successfully",
    });
  } catch (err) {
    res.status(400).json({
      status: "error",
      message: err.message || "Logout failed",
    });
  }
};

module.exports = { signup, login, refresh, logout };
