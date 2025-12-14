import pool from "../db/db"; // Importing the database connection pool
import { Product } from "./product.model"; // Importing Product interface   

// Fetch all products from the database
export async function getAllProducts(): Promise<Product[]> {
  const [rows] = await pool.query("SELECT * FROM product ORDER BY product_id DESC");
  return rows as Product[];
}

// Fetch a single product by its ID
export async function getProductById(id: number): Promise<Product | null> {
  const [rows] = await pool.query("SELECT * FROM product WHERE product_id = ?", [id]);
  const results = rows as Product[];
  return results.length ? results[0] : null;
}

// Create a new product in the database
export async function createProduct(product: Product): Promise<Product> {
  const { name, category, price, quantity, description, scripture_theme } = product;

  const [result] = await pool.query(
    `INSERT INTO product (name, category, price, quantity, description, scripture_theme)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name, category ?? null, price ?? null, quantity ?? null, description ?? null, scripture_theme ?? null]
  );

  const insertResult = result as any;
  const insertedId = insertResult.insertId as number;

  // Fetching and returning the newly created product
  const created = await getProductById(insertedId);
  if (!created) {
    throw new Error("Failed to fetch product after creation");
  }
  return created;
}

// Update an existing product by its ID
export async function updateProduct(id: number, product: Product): Promise<Product | null> {
  const existing = await getProductById(id);
  if (!existing) {
    return null;
  }

  const updated: Product = {
    ...existing,
    ...product
  };

  const { name, category, price, quantity, description, scripture_theme } = updated; // Destructuring updated fields
  // Executing the update query
  await pool.query(
    `UPDATE product
     SET name = ?, category = ?, price = ?, quantity = ?, description = ?, scripture_theme = ?
     WHERE product_id = ?`,
    [name, category ?? null, price ?? null, quantity ?? null, description ?? null, scripture_theme ?? null, id]
  );
  // Fetching and returning the updated product
  const refreshed = await getProductById(id);
  return refreshed;
}

// Delete a product by its ID
export async function deleteProduct(id: number): Promise<boolean> {
  const [result] = await pool.query("DELETE FROM product WHERE product_id = ?", [id]);
  const deleteResult = result as any;
  return deleteResult.affectedRows > 0;
}