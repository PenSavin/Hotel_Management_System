const { pool } = require("../config/database");

const roomColumns =
  "room_id AS id, room_number, room_type, status, description";

async function listRooms() {
  const [rooms] = await pool.query(
    `SELECT ${roomColumns} FROM rooms ORDER BY room_id`,
  );
  return rooms;
}

async function findRoomById(id) {
  const [rooms] = await pool.query(
    `SELECT ${roomColumns} from rooms WHERE room_id = ?`,
    [id],
  );
  return rooms[0] || null;
}

async function createRooms({ room_number, room_type, status, description }) {
  const [result] = await pool.query(
    "INSERT INTO rooms(room_number, room_type, status, description) VALUE (?,?,?,?) ",
    [room_number, room_type, status, description]
  );
  return findRoomById(result.insertId);
}

module.exports = {
    listRooms,
    findRoomById,
    createRooms
}
