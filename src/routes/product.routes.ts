import { Router } from "express";
import {
  getProductsHandler,
  getProductByIdHandler,
  createProductHandler,
  updateProductHandler,
  deleteProductHandler
} from "../controllers/product.controller";

const router = Router(); // Creating a new router instance

// Base path: /api/products
router.get("/", getProductsHandler);
router.get("/:id", getProductByIdHandler);
router.post("/", createProductHandler);
router.put("/:id", updateProductHandler);
router.delete("/:id", deleteProductHandler);

export default router; // Exporting the router to be used in the main app