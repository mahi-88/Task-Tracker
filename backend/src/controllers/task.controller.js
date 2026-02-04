import {
  createTask,
  getTasksByUser,
  getTaskById,
  updateTask,
  deleteTask,
} from "../services/task.service.js";

export const createTaskHandler = async (req, res) => {
  try {
    const { title, description, status, priority } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });

    const data = {
      title,
      description,
      status: status || "pending",
      priority: priority || "medium",
      userId: req.user.id,
    };

    const task = await createTask(data);
    return res.status(201).json({ message: "Task created", task });
  } catch (err) {
    console.error("createTaskHandler error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const listTasksHandler = async (req, res) => {
  try {
    const tasks = await getTasksByUser(req.user.id);
    return res.json({ tasks });
  } catch (err) {
    console.error("listTasksHandler error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getTaskHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await getTaskById(id, req.user.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    return res.json({ task });
  } catch (err) {
    console.error("getTaskHandler error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateTaskHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updated = await updateTask(id, req.user.id, updates);
    if (!updated) return res.status(404).json({ message: "Task not found or not yours" });
    return res.json({ message: "Task updated", task: updated });
  } catch (err) {
    console.error("updateTaskHandler error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteTaskHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await deleteTask(id, req.user.id);
    if (!deleted) return res.status(404).json({ message: "Task not found or not yours" });
    return res.json({ message: "Task deleted" });
  } catch (err) {
    console.error("deleteTaskHandler error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
