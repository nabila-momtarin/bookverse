import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import connectDB from "./config/db.ts";

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    console.log("Connecting to database...");
    await connectDB();
    console.log("Database connected ✅");

    app.listen(PORT, () => {
      console.log(`BookVerse API running on port ${PORT} 🚀`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

startServer();
