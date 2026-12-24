const roomModel = require("../models/roomModel");

async function getallRooms(req, res) {
  const rooms = roomModel.listRooms;
  return res.status(200).json(rooms);
}
