const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");

function parseUserId(value) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

async function getAllUsers(req, res) {
  const users = await userModel.listUsers();
  return res.status(200).json(users);
}

async function getUserById(req, res) {
  const id = parseUserId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "id must be a positive integer" });
  }

  const user = await userModel.findUserById(id);
  if (!user) return res.status(404).json({ error: "User not found" });
  return res.status(200).json(user);
}

async function createUser(req, res) {
  const username = typeof req.body?.username === "string" ? req.body.username.trim() : "";
  const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  const fullNameValue = req.body?.fullName ?? req.body?.full_name ?? req.body?.name;
  const fullName = typeof fullNameValue === "string" ? fullNameValue.trim() : "";

  if (!username || !email || !password || !fullName) {
    return res.status(400).json({
      error: "username, email, password, and fullName are required",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await userModel.createUser({
    username,
    email,
    password: hashedPassword,
    fullName,
  });
  return res.status(201).json(user);
}

async function updateUser(req, res) {
  const id = parseUserId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "id must be a positive integer" });
  }

  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (!name) {
    return res.status(400).json({ error: "name is required" });
  }

  const user = await userModel.updateUser(id, name);
  if (!user) return res.status(404).json({ error: "User not found" });
  return res.status(200).json(user);
}

async function deleteUser(req, res) {
  const id = parseUserId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "id must be a positive integer" });
  }

  const deleted = await userModel.deleteUser(id);
  if (!deleted) return res.status(404).json({ error: "User not found" });
  return res.status(200).json({ message: "User deleted successfully" });
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
