import { Router } from "express";
import { createTask } from "../controllers/taskController.js";

export const taskRoutes = Router();
taskRoutes.post("/create-task", createTask);
