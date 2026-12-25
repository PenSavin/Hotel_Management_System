const express = require("express");
const router = express.Router();

const floorController = require("../controllers/floorController");
const adminMiddleware = require("../middleware/adminMiddleware");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", floorController.getAllFloors);
router.get("/:id", floorController.findFloorsById);
router.post("/", authMiddleware, adminMiddleware, floorController.createFloors);
router.put("/:id", authMiddleware, adminMiddleware, floorController.updateFloor);
router.delete("/:id", authMiddleware, adminMiddleware, floorController.deleteFloor);

module.exports = router;
