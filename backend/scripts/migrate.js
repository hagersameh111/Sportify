import "dotenv/config";
import { readFile } from "node:fs/promises";
import pg from "pg";

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL must be set in backend/.env");
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

try {
  const schema = await readFile(new URL("../db/schema.sql", import.meta.url), "utf8");
  await pool.query(schema);
  console.log("Database schema is up to date.");
} finally {
  await pool.end();
}
