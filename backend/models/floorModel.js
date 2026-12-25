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

module.exports = {
  listFloors,
  getFloorsById: getfloorsbyId,
  createFloors
};
