const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const config = require("../config");
const userRepo = require("../repositories/user.repo");
const TokenModel = require("../models/token.model");

const saltRounds = 10;

const hashPassword = (pw) => bcrypt.hash(pw, saltRounds);
const comparePassword = (pw, hash) => bcrypt.compare(pw, hash);

const generateAccessToken = (user) => {
  return jwt.sign(
    { sub: user._id, role: user.role },
    config.jwt.accessSecret, // ✅ gunakan accessSecret
    { expiresIn: config.jwt.accessExpiresIn } // ✅ gunakan accessExpiresIn
  );
};

const generateRefreshToken = async (user) => {
  const raw = crypto.randomBytes(64).toString("hex");
  const hashed = await bcrypt.hash(raw, saltRounds);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  await TokenModel.create({ userId: user._id, token: hashed, expiresAt });
  return raw;
};

const revokeRefreshToken = async (raw) => {
  const tokens = await TokenModel.find();
  for (const t of tokens) {
    const ok = await bcrypt.compare(raw, t.token);
    if (ok) {
      await TokenModel.findByIdAndDelete(t._id);
      return true;
    }
  }
  return false;
};

const signup = async ({ name, email, password, role }) => {
  const exists = await userRepo.findByEmail(email);
  if (exists) throw new Error("Email already registered");
  const hashed = await hashPassword(password);
  const user = await userRepo.createUser({
    name,
    email,
    password: hashed,
    role,
  });
  return user;
};

const login = async ({ email, password }) => {
  const user = await userRepo.findByEmail(email);
  if (!user) throw new Error("Invalid credentials");
  const ok = await comparePassword(password, user.password);
  if (!ok) throw new Error("Invalid credentials");

  const accessToken = generateAccessToken(user);
  const refreshToken = await generateRefreshToken(user);
  return { user, accessToken, refreshToken };
};

const refresh = async (rawToken) => {
  const tokens = await TokenModel.find();
  for (const t of tokens) {
    const match = await bcrypt.compare(rawToken, t.token);
    if (match && t.expiresAt > new Date()) {
      const user = await userRepo.findById(t.userId);
      const accessToken = generateAccessToken(user);
      return { accessToken };
    }
  }
  throw new Error("Invalid refresh token");
};

module.exports = { signup, login, refresh, revokeRefreshToken };
