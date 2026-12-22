const { pool } = require("../config/database");

async function listUsers() {
  const [users] = await pool.query("SELECT id, name FROM users ORDER BY id");
  return users;
}

async function findUserById(id) {
  const [users] = await pool.query("SELECT id, name FROM users WHERE id = ?", [id]);
  return users[0] || null;
}

async function createUser(name) {
  const [result] = await pool.query("INSERT INTO users (name) VALUES (?)", [name]);
  return findUserById(result.insertId);
}

async function updateUser(id, name) {
  const existingUser = await findUserById(id);
  if (!existingUser) return null;

  await pool.query("UPDATE users SET name = ? WHERE id = ?", [name, id]);
  return findUserById(id);
}

async function deleteUser(id) {
  const [result] = await pool.query("DELETE FROM users WHERE id = ?", [id]);
  return result.affectedRows > 0;
}

module.exports = {
  listUsers,
  findUserById,
  createUser,
  updateUser,
  deleteUser,
};
