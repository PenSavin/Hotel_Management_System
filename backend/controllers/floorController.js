const floorModel = require("../models/floorModel");

// Get all floors
async function getAllFloors(req, res) {
  try {
    const floors = await floorModel.listFloors();

    if (floors.length === 0) {
      return res.status(404).json({
        message: "No floors found",
      });
    }

    return res.status(200).json(floors);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

// Get floor by ID
async function findFloorsById(req, res) {
  try {
    const floorId = req.params.id;

    const floor = await floorModel.getFloorsById(floorId);

    if (!floor) {
      return res.status(404).json({
        message: "Floor not found",
      });
    }

    return res.status(200).json(floor);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

async function createFloors(req, res) {
  try {
    const { floor_number, description } = req.body;
    const newFloor = floorModel.createFloors({ floor_number, description });
    return res.status(200).json({
      message: "Floor Created Successfully",
    });
  } catch {
    return res.status(500).json({
      message: message.error,
    });
  }
}

async function updateFloor(req, res) {
  try {
    const floorId = req.params.id;
    const { floor_number, description } = req.body;
    const updatedFloor = await floorModel.updateFloor(floorId, {
      floor_number,
      description,
    });
    return res.status(200).json({
      message: "Floor Updated Successfully",
      updatedFloor,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

async function deleteFloor(req, res) {
  try {
    const floorId = req.params.id;
    const deleted = await floorModel.deleteFloor(floorId);
    if (!deleted) {
      return res.status(404).json({ message: "Floor not found" });
    }
    return res.status(200).json({ message: "Floor deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

module.exports = {
  getAllFloors,
  findFloorsById,
  createFloors,
  updateFloor,
  deleteFloor
};
