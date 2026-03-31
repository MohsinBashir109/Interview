import mongoose from "mongoose";

const MONGO_URI = "mongodb://localhost:27017/tasksd";
export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
    process.exit(1);
  }
};
