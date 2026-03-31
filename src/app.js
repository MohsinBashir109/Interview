import { connectDB } from "./dbConfig/db.js";
import { errorMiddleware } from "./middlewares/errorMiddleware.js";
import express from "express";
import { taskRoutes } from "./routes/tasksRoutes.js";

// import tasksRoutes from "./routes/tasksRoutes.js";

const PORT = 8000;
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.use("/api/tasks", tasksRoutes);
app.use("/api/task", taskRoutes);
// error middleware should be after routes
app.use(errorMiddleware);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Server startup error:", error.message);
  }
};

startServer();
