const express = require("express");
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/tasks");
const { authenticate, authorize } = require("../middleware/auth");

const router = express.Router();

router.use(authenticate);

router.post("/", authorize(["super-admin", "admin", "manager"]), createTask);

router.get("/", authorize(["super-admin", "admin"]), getTasks);

router.put("/:id", authorize(["super-admin", "admin"]), updateTask);

router.delete(
  "/:id",
  authorize(["super-admin", "admin", "manager"]),
  deleteTask
);

module.exports = router;
