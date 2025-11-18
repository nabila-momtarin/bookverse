import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI as string;

async function connectDB(): Promise<void> {
  if (!MONGO_URI) {
    throw new Error("MONGO_URI is not defined in environment variables");
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected at:", MONGO_URI);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
}

export default connectDB;
