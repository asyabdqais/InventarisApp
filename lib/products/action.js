export async function getAllProducts(search = "", page = 1, limit = 10) {
  const offset = (page - 1) * limit;
  const searchTerm = `%${search}%`;

  try {
    const [products] = await pool.query(
      `SELECT * FROM products
      WHERE name LIKE ?
      ORDER BY id ASC
      LIMIT ? OFFSET ?`,
      [searchTerm, limit, offset],
    );
    console.log("hallo");

    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

