import { Error } from "mongoose";
import Task from "../models/Tasks.js";
import { catchAsync } from "../utils/catchAsync.js";

export const createTask = catchAsync(async (req, res, next) => {
  console.log("Method:", req.method);
  console.log("URL:", req.originalUrl);
  console.log("URL:", req.body);
  console.log("URL:", req);
  const { title, description, status, priority, dueDate } = req.body;
  if (!title) {
    const error = new Error("Title is required");
    error.statusCode = 400;
    return next(error);
  }
  const task = await Task.create({
    title,
    description,
    status,
    priority,
    dueDate,
  });
  return res.status(201).json({
    success: true,
    message: "Task created successfully",
    task,
  });
});
