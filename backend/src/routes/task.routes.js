import express from "express";
import {
  createTaskHandler,
  listTasksHandler,
  getTaskHandler,
  updateTaskHandler,
  deleteTaskHandler,
} from "../controllers/task.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

// All task routes are protected
router.use(authMiddleware);

router.post("/", createTaskHandler);        // POST /api/tasks
router.get("/", listTasksHandler);          // GET /api/tasks
router.get("/:id", getTaskHandler);         // GET /api/tasks/:id
router.put("/:id", updateTaskHandler);      // PUT /api/tasks/:id
router.delete("/:id", deleteTaskHandler);   // DELETE /api/tasks/:id

export default router;
