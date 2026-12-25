const express = require("express");
const router = express.Router();

const roomController = require("../controllers/roomController");
const adminMiddleware = require("../middleware/adminMiddleware");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", roomController.getallRooms);
router.get("/:id", roomController.getRoomById);
router.post("/", authMiddleware, adminMiddleware, roomController.createRoom);
router.put("/:id", authMiddleware, adminMiddleware, roomController.updateRoom);
router.delete("/:id", authMiddleware, adminMiddleware, roomController.deleteRoom);

module.exports = router;