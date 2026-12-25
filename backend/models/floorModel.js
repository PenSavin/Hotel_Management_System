const { pool } = require("../config/database");

const floorColumns = `
  f.floor_id AS id,
  f.floor_number,
  f.description
`;

async function listFloors() {
  const [floors] = await pool.query(`
    SELECT ${floorColumns}
    FROM floors f
    ORDER BY f.floor_id
  `);

  return floors;
}

async function getfloorsbyId(floorId) {
  const [floors] = await pool.query(
    `
      SELECT ${floorColumns}
      FROM floors f
      WHERE f.floor_id = ?
    `,
    [floorId],
  );

  return floors[0] || null;
}

async function createFloors({ floor_number, description }) {
  const [result] = await pool.query(
    `INSERT INTO floors (floor_number, description)
        VALUES (?, ?)`,
    [floor_number, description],
  );
}

async function updateFloor(floorId, { floor_number, description }) {
  const [result] = await pool.query(
    `UPDATE floors SET floor_number = ?, description = ? WHERE floor_id = ?`,
    [floor_number, description, floorId],
  );
  if (floor === 0) {
    return null;
  }
  return getfloorsbyId(floorId);
}

async function deleteFloor(floorId) {
    const [result] = await pool.query(
        `DELETE FROM floors WHERE floor_id = ?`,
        [floorId]
    );
    return result.affectedRows > 0;
}

module.exports = {
  listFloors,
  getFloorsById: getfloorsbyId,
  createFloors,
  updateFloor,
  deleteFloor
};