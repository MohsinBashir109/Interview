import { Error } from "mongoose";
import Task from "../models/Tasks.js";
import { catchAsync } from "../utils/catchAsync.js";

export const createTask = catchAsync(async (req, res, next) => {
  console.log("Method:", req.method);
  console.log("URL:", req.originalUrl);
  console.log("URL:", req.body);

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
    data: { task },
  });
});

export const getAllTasks = catchAsync(async (req, res, next) => {
  const tasks = await Task.find();

  return res.status(200).json({
    success: true,
    message: "Tasks fetched successfully",
    data: { tasks },
  });
});

export const getTaskByStatus = catchAsync(async (req, res, next) => {
  const completedTasks = await Task.find({
    status: "completed",
  });

  if (completedTasks.length === 0) {
    return res.status(200).json({
      success: true,
      message: "No Task completed",
      data: { completedTasks },
    });
  }
  return res.status(200).json({
    success: true,
    message: "Retrived completed Tasks",
    data: { completedTasks },
  });
});

export const getTaskByPriority = catchAsync(async (req, res, next) => {
  console.log(req.url);
  const highTasks = await Task.find({
    priority: "high",
  });

  if (highTasks.length === 0) {
    return res.status(201).json({
      success: true,
      message: "No Task found",
      data: { highTasks },
    });
  }
  return res.status(200).json({
    success: true,
    message: "Retrived high priority Tasks",
    data: { highTasks },
  });
});

export const getTaskByTitle = catchAsync(async (req, res, next) => {
  console.log(req.url);
  const tasks = await Task.find({
    title: {
      $regex: "Native",
      $options: "i",
    },
  });

  if (tasks.length === 0) {
    return res.status(201).json({
      success: true,
      message: "No Task found",
      data: { tasks },
    });
  }
  return res.status(200).json({
    success: true,
    message: "Retrived Tasks",
    data: { tasks },
  });
});
