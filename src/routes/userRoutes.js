const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");
const adminMiddleware = require("../middleware/adminMiddleware");
const authMiddleware = require("../middleware/authMiddleware");

// Apply authentication middleware to all routes
// router.use(authMiddleware);

router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);
router.post("/",authMiddleware, adminMiddleware, userController.createUser);
router.put("/:id", authMiddleware, adminMiddleware, userController.updateUser);
router.delete("/:id", authMiddleware, adminMiddleware, userController.deleteUser);

module.exports = router;
