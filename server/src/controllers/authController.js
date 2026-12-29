const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { jwtSecret, jwtExpiresIn } = require("../config/env");

function signToken(user) {
  return jwt.sign({ id: user._id.toString(), email: user.email }, jwtSecret, { expiresIn: jwtExpiresIn });
}

async function signup(req, res) {
  const { name, email, password } = req.body || {};
  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required.");
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    res.status(409);
    throw new Error("An account with this email already exists.");
  }

  const user = await User.create({ name: name || email.split("@")[0], email, password });
  res.status(201).json({ user, token: signToken(user) });
}

async function login(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required.");
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }

  res.json({ user, token: signToken(user) });
}

async function me(req, res) {
  const user = await User.findById(req.user.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found.");
  }
  res.json({ user });
}

module.exports = { signup, login, me };
