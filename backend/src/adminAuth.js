import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { pool } from "./db.js";

const COOKIE_NAME = "sportify_admin_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const COOKIE_PATH = "/api/admin";

function hashToken(token) {
  return createHash("sha256").update(token).digest("hex");
}

function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: COOKIE_PATH,
    maxAge: SESSION_TTL_MS,
  };
}

export async function loginAdmin(req, res) {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";

  if (!email || !password || password.length > 200) {
    return res.status(400).json({ error: "Enter a valid email and password." });
  }

  const result = await pool.query(
    "SELECT id, email, password_hash FROM admin_users WHERE email = $1 AND is_active = TRUE",
    [email],
  );
  const admin = result.rows[0];

  if (!admin || !(await bcrypt.compare(password, admin.password_hash))) {
    return res.status(401).json({ error: "Email or password is incorrect." });
  }

  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await pool.query(
    "INSERT INTO admin_sessions (admin_user_id, token_hash, expires_at) VALUES ($1, $2, $3)",
    [admin.id, hashToken(token), expiresAt],
  );

  res.cookie(COOKIE_NAME, token, cookieOptions());
  return res.json({ admin: { id: admin.id, email: admin.email } });
}

export async function requireAdmin(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return res.status(401).json({ error: "Admin sign-in required." });

  try {
    const result = await pool.query(
      `SELECT u.id, u.email
       FROM admin_sessions s
       JOIN admin_users u ON u.id = s.admin_user_id
       WHERE s.token_hash = $1 AND s.expires_at > NOW() AND u.is_active = TRUE`,
      [hashToken(token)],
    );

    if (!result.rows[0]) {
      res.clearCookie(COOKIE_NAME, { ...cookieOptions(), maxAge: undefined });
      return res.status(401).json({ error: "Admin session expired. Sign in again." });
    }

    req.admin = result.rows[0];
    return next();
  } catch (error) {
    return next(error);
  }
}

export async function currentAdmin(req, res) {
  return res.json({ admin: req.admin });
}

export async function logoutAdmin(req, res) {
  const token = req.cookies?.[COOKIE_NAME];
  if (token) {
    await pool.query("DELETE FROM admin_sessions WHERE token_hash = $1", [hashToken(token)]);
  }
  res.clearCookie(COOKIE_NAME, { ...cookieOptions(), maxAge: undefined });
  return res.status(204).end();
}
