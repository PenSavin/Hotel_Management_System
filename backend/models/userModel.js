const { pool } = require("../config/database");

const userColumns = "user_id AS id, username, email, full_name AS name, role, status";

async function listUsers() {
  const [users] = await pool.query(`SELECT ${userColumns} FROM users ORDER BY user_id`);
  return users;
}

async function findUserById(id) {
  const [users] = await pool.query(`SELECT ${userColumns} FROM users WHERE user_id = ?`, [id]);
  return users[0] || null;
}

async function createUser({ username, email, password, fullName }) {
  const [result] = await pool.query(
    "INSERT INTO users (username, email, password, full_name) VALUES (?, ?, ?, ?)",
    [username, email, password, fullName]
  );
  return findUserById(result.insertId);
}

async function updateUser(id, name) {
  const existingUser = await findUserById(id);
  if (!existingUser) return null;

  await pool.query("UPDATE users SET full_name = ? WHERE user_id = ?", [name, id]);
  return findUserById(id);
}

async function deleteUser(id) {
  const [result] = await pool.query("DELETE FROM users WHERE user_id = ?", [id]);
  return result.affectedRows > 0;
}

module.exports = {
  listUsers,
  findUserById,
  createUser,
  updateUser,
  deleteUser,
};
