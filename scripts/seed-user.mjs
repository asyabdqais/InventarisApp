import bcrypt from "bcryptjs";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: "postgresql://postgres:123@localhost:5432/db_inventaris",
});

const username = "admin";
const password = "123";
const name = "Administrator";

const hashedPassword = await bcrypt.hash(password, 10);

// Hapus user lama jika ada, lalu insert ulang dengan password yang sudah di-hash
await pool.query("DELETE FROM users WHERE username = $1", [username]);
await pool.query(
  "INSERT INTO users (name, username, password) VALUES ($1, $2, $3)",
  [name, username, hashedPassword]
);

console.log("✅ User berhasil dibuat:");
console.log("   Username :", username);
console.log("   Password :", password);
console.log("   Hash     :", hashedPassword);

await pool.end();
