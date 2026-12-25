const roomModel = require("../models/roomModel");

async function getallRooms(req, res) {
  try {
    const rooms = await roomModel.listRooms();
    return res.status(200).json(rooms);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function getRoomById(req, res) {
  try {
    const roomId = req.params.id;
    const room = await roomModel.findRoomById(roomId);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    return res.status(200).json(room);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function createRoom(req, res) {
  try {
    const {
      room_number,
      room_type_id,
      floor_id,
      status,
      description
    } = req.body;

    if (!room_number || !room_type_id || !floor_id) {
      return res.status(400).json({
        message: "Room number, room type ID and floor ID are required"
      });
    }

    const newRoom = await roomModel.createRooms({
      room_number,
      room_type_id,
      floor_id,
      status,
      description
    });

    return res.status(201).json(newRoom);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function updateRoom(req, res) {
  try {
    const roomId = req.params.id;

    const {
      room_number,
      room_type_id,
      floor_id,
      status,
      description
    } = req.body;

    const room = await roomModel.updateRoom(roomId, {
      room_number,
      room_type_id,
      floor_id,
      status,
      description
    });

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    return res.status(200).json(room);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

async function deleteRoom(req, res) {
  try {
    const roomId = req.params.id;
    const room = await roomModel.deleteRoom(roomId);
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }
    return res.status(200).json({ message: "Room deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

module.exports = {
  getallRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom
};
