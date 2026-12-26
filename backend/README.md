# Sportify backend: admin and events

This backend provides administrator sign-in and event management for the UAE first release. Events are created as drafts by an admin, then published or cancelled from the admin dashboard. Public pages only receive published upcoming events.

## Local setup

From this directory:

1. Copy `.env.example` to `.env` and set a unique `ADMIN_PASSWORD` with at least 12 characters.
2. Install dependencies with `npm install`.
3. Start the local PostgreSQL container with `npm run db:start`.
4. Generate Prisma Client with `npm run db:generate`.
5. Create the database tables with `npm run db:migrate`.
6. Create the first admin with `npm run db:seed-admin`.
7. Start the API with `npm run dev`.

The local Compose database uses the `sportify` development credentials from `.env.example`. Change them before any shared or deployed use. `npm run db:stop` stops the container and keeps its data volume.

## Admin API

- `POST /api/admin/auth/login` accepts `{ "email", "password" }`, then sets an HTTP-only session cookie.
- `GET /api/admin/auth/me` returns the signed-in admin.
- `POST /api/admin/auth/logout` removes the server-side session and clears the cookie.
- `GET /api/admin/events` lists all events for a signed-in admin.
- `POST /api/admin/events` creates a race or team event as a draft.
- `PUT /api/admin/events/:id` updates an event.
- `POST /api/admin/events/:id/publish` publishes an event.
- `POST /api/admin/events/:id/cancel` cancels a published event.
- `GET /api/events` lists published upcoming events for the public site.
- `GET /api/events/:id` returns a published event's details.
- `GET /api/health` checks that the API process is responding.

Race categories and fees are informational in this release. Participant registration and payment are not implemented yet. Cover images currently use an optional URL; file upload storage is not configured.

Passwords are stored as bcrypt hashes. Session tokens are random, returned only in an HTTP-only cookie, and stored in PostgreSQL as SHA-256 hashes. Sessions expire after eight hours. The login endpoint is rate-limited.

The Vite dev server proxies `/api` to `http://localhost:4000`; set `FRONTEND_ORIGIN` if the front end runs on another origin.
