import {
  createTask,
  getAllTasks,
  getTaskByPriority,
  getTaskByStatus,
  getTaskByTitle,
} from "../controllers/taskController.js";

import { Router } from "express";

export const taskRoutes = Router();
taskRoutes.post("/create-task", createTask);
taskRoutes.get("/get-all-tasks", getAllTasks);
taskRoutes.get("/get-all-completed-tasks", getTaskByStatus); //completed
taskRoutes.get("/get-all-high-priority-tasks", getTaskByPriority); //high
taskRoutes.get("/get-all-title-tasks", getTaskByTitle); //"meeting"
