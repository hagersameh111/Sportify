import pg from "pg";
import { requireDatabaseUrl } from "./config.js";

const { Pool } = pg;

export const pool = new Pool({ connectionString: requireDatabaseUrl() });

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error", error);
});
