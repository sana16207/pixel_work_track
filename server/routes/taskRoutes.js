const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  getTasks,
  createTask,
  toggleTask,
  deleteTask
} = require("../controllers/taskController");

router.get("/", protect, getTasks);
router.post("/", protect, createTask);
router.put("/:id", protect, toggleTask);
router.delete("/:id", protect, deleteTask);

module.exports = router;