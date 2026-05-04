import { pool } from "@/lib/db";

export async function getAllProducts(search = "", page = 1, limit = 10) {
  const offset = (page - 1) * limit;
  const searchTerm = `%${search}%`;

  try {
    const result = await pool.query(
      `SELECT * FROM products
      WHERE name LIKE $1
      ORDER BY id ASC
      LIMIT $2 OFFSET $3`,
      [searchTerm, limit, offset],
    );
    console.log("hallo");

    return result.rows;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getProductCount(search = "") {
  const searchTerm = `%${search}%`;
  try {
    const result = await pool.query(
      "SELECT COUNT(*) as count FROM products WHERE name LIKE $1",
      [searchTerm],
    );
    return parseInt(result.rows[0].count);
  } catch (error) {
    return 0;
  }
}

export async function getProductById(id) {
  try {
    const result = await pool.query("SELECT * FROM products WHERE id = $1", [
      id,
    ]);
    return result.rows[0];
  } catch (error) {
    console.error("Error fetching product:", error);
    throw new Error("Failed to fetch product");
  }
}

export async function createProduct(productData) {
  try {
    const { name, description, price, stock } = productData;
    const result = await pool.query(
      "INSERT INTO products (name, price, stock) VALUES ($1, $2, $3) RETURNING id",
      [name, price, stock],
    );
    return result.rows[0]?.id;
  } catch (error) {
    console.error("Error creating product:", error);
    throw new Error("Failed to create product");
  }
}

export async function updateProduct(id, productData) {
  try {
    const { name, price, stock } = productData;
    const result = await pool.query(
      "UPDATE products SET name = $1, price = $2, stock = $3 WHERE id = $4 RETURNING id",
      [name, price, stock, id],
    );
    return result.rows[0]?.id;
  } catch (error) {
    console.error("Error updating product:", error);
    throw new Error("Failed to update product");
  }
}

export async function deleteProduct(id) {
  try {
    const result = await pool.query(
      "DELETE FROM products WHERE id = $1 RETURNING id",
      [id],
    );
    return result.rows[0]?.id;
  } catch (error) {
    console.error("Error deleting product:", error);
    throw new Error("Failed to delete product");
  }
}
