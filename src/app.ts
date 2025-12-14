import express from "express";
import cors from "cors";
import productRoutes from "./routes/product.routes";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get("/", (_req, res) => {
  res.json({
    message: process.env.GREETING || "NLIC Bookstore API is running",
  });
});

// API Routes
app.use("/api/products", productRoutes);

export default app;