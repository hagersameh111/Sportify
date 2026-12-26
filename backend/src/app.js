import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import { config } from "./config.js";
import { currentAdmin, loginAdmin, logoutAdmin, requireAdmin } from "./adminAuth.js";
import { changeEventStatus, createEvent, getPublicEvent, listEvents, listPublicEvents, updateEvent } from "./events.js";

export const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: config.frontendOrigin, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.get("/api/events", listPublicEvents);
app.get("/api/events/:id", getPublicEvent);

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many sign-in attempts. Try again later." },
});

app.post("/api/admin/auth/login", loginLimiter, loginAdmin);
app.get("/api/admin/auth/me", requireAdmin, currentAdmin);
app.post("/api/admin/auth/logout", requireAdmin, logoutAdmin);

app.get("/api/admin/events", requireAdmin, listEvents);
app.post("/api/admin/events", requireAdmin, createEvent);
app.put("/api/admin/events/:id", requireAdmin, updateEvent);
app.post("/api/admin/events/:id/:action", requireAdmin, changeEventStatus);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: "An unexpected server error occurred." });
});
