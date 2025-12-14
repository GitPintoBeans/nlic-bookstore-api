import { Request, Response } from "express"; // Importing types for request and response
// Importing repository functions for product operations
import { 
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from "../models/product.repository";
import { Product } from "../models/product.model"; // Importing Product interface

// Handler to get all products
export async function getProductsHandler(req: Request, res: Response) {
  try {
    const products = await getAllProducts();
    res.json(products); // Returning the list of products

    // Error handling
  } catch (error) {
    console.error("Error getting products:", error);
    res.status(500).json({ message: "Failed to get products" });
  }
}

// Handler to get a product by ID
export async function getProductByIdHandler(req: Request, res: Response) {
     // Extracting and validating product ID from request parameters
    try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    // Fetching product by ID
    const product = await getProductById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Returning the found product
    res.json(product);
    // Error handling
  } catch (error) {
    console.error("Error getting product:", error);
    res.status(500).json({ message: "Failed to get product" });
  }
}

// Handler to create a new product
export async function createProductHandler(req: Request, res: Response) {
  try {
    const body = req.body as Product;
    
    // Validate required field
    if (!body.name) { 
      return res.status(400).json({ message: "Product name is required" });
    }

    const created = await createProduct(body);
    res.status(201).json(created);
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ message: "Failed to create product" });
  }
}

// Handler to update an existing product
export async function updateProductHandler(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }
    
    const body = req.body as Product;
    const updated = await updateProduct(id, body);
    
    // if product to update was not found
    if (!updated) { 
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(updated);
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ message: "Failed to update product" });
  }
}

// Handler to delete a product
export async function deleteProductHandler(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid product ID" }); // Validating product ID
    }
    // Attempting to delete the product
    const deleted = await deleteProduct(id);
    // if product to delete was not found
    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }
    
    // Returning no content status after successful deletion
    res.status(204).send();
  // Error handling
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ message: "Failed to delete product" });
  }
}