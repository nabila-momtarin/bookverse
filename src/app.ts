import express, { Application, Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import errorHandler from "./middlewares/error.middleware.ts";

// Load env vars once at app start
dotenv.config();

const app: Application = express();

// Global middlewares
app.use(cors());
app.use(express.json());

// Simple health check route
app.get("/health", (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "BookVerse API is up and running 🚀",
    });
});

// Placeholder for future routes



// Global error handler
app.use(errorHandler);

export default app;