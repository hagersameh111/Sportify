import "dotenv/config";
import bcrypt from "bcryptjs";
import pg from "pg";

const { ADMIN_EMAIL, ADMIN_PASSWORD, DATABASE_URL } = process.env;
if (!DATABASE_URL) throw new Error("DATABASE_URL must be set in backend/.env");
if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env");
if (ADMIN_PASSWORD.length < 12) throw new Error("ADMIN_PASSWORD must contain at least 12 characters");

const pool = new pg.Pool({ connectionString: DATABASE_URL });
try {
  const email = ADMIN_EMAIL.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  const result = await pool.query(
    `INSERT INTO admin_users (email, password_hash)
     VALUES ($1, $2)
     ON CONFLICT (email) DO NOTHING
     RETURNING id, email`,
    [email, passwordHash],
  );

  if (result.rows[0]) {
    console.log(`Created admin account: ${result.rows[0].email}`);
  } else {
    console.log(`Admin account already exists: ${email}; password was not changed.`);
  }
} finally {
  await pool.end();
}
