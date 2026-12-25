const { pool } = require("../config/database");

const roomColumns = `
  r.room_id AS id,
  r.room_number,
  rt.type_name AS room_type,
  f.floor_number AS floor,
  r.status,
  r.description
`;

async function listRooms() {
  const [rooms] = await pool.query(`
    SELECT ${roomColumns}
    FROM rooms r
    INNER JOIN room_types rt
      ON r.room_type_id = rt.room_type_id
    INNER JOIN floors f
      ON r.floor_id = f.floor_id
    ORDER BY r.room_id
  `);

  return rooms;
}

async function findRoomById(id) {
  const [rooms] = await pool.query(
    `
    SELECT ${roomColumns}
    FROM rooms r
    INNER JOIN room_types rt
      ON r.room_type_id = rt.room_type_id
    INNER JOIN floors f
      ON r.floor_id = f.floor_id
    WHERE r.room_id = ?
  `,
    [id],
  );

  return rooms[0] || null;
}

async function createRooms({
  room_type_id,
  floor_id,
  room_number,
  status,
  description,
}) {
  const [result] = await pool.query(
    `INSERT INTO rooms
    (room_type_id, floor_id, room_number, status, description)
    VALUES (?, ?, ?, ?, ?)`,
    [room_type_id, floor_id, room_number, status, description],
  );

  return findRoomById(result.insertId);
}

async function updateRoom(
  id,
  { room_type_id, floor_id, room_number, status, description },
) {
  const [result] = await pool.query(
    `UPDATE rooms
    SET room_type_id = ?, floor_id = ?, room_number = ?, status = ?, description = ?
    WHERE room_id = ?`,
    [room_type_id, floor_id, room_number, status, description, id],
  );

  if (result.affectedRows === 0) {
    return null;
  }

  return findRoomById(id);
}

async function deleteRoom(roomId) {
  const [result] = await pool.query(
    `DELETE FROM rooms WHERE room_id = ?`,[roomId]
  );
  return result.affectedRows > 0;
}

module.exports = {
  listRooms,
  findRoomById,
  createRooms,
  updateRoom,
  deleteRoom
};
