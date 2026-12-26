CREATE TABLE IF NOT EXISTS admin_users (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT admin_users_email_lowercase CHECK (email = LOWER(email))
);

CREATE TABLE IF NOT EXISTS admin_sessions (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  admin_user_id BIGINT NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS admin_sessions_expiry_idx ON admin_sessions (expires_at);

DO $$ BEGIN
  CREATE TYPE event_type AS ENUM ('RACE', 'TEAM');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$ BEGIN
  CREATE TYPE event_status AS ENUM ('DRAFT', 'PUBLISHED', 'CANCELLED');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS events (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  type event_type NOT NULL,
  status event_status NOT NULL DEFAULT 'DRAFT',
  title TEXT NOT NULL,
  sport TEXT NOT NULL,
  description TEXT,
  starts_at TIMESTAMPTZ NOT NULL,
  city TEXT NOT NULL,
  venue TEXT,
  image_url TEXT,
  team_name TEXT,
  price_aed NUMERIC(10,2),
  capacity INTEGER CHECK (capacity IS NULL OR capacity >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT events_type_fields_check CHECK (
    (type = 'TEAM' AND team_name IS NOT NULL AND LENGTH(TRIM(team_name)) > 0)
    OR (type = 'RACE' AND team_name IS NULL AND price_aed IS NULL)
  )
);
CREATE INDEX IF NOT EXISTS events_status_starts_at_idx ON events (status, starts_at);

CREATE TABLE IF NOT EXISTS race_categories (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  event_id BIGINT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  distance TEXT NOT NULL,
  fee_aed NUMERIC(10,2),
  capacity INTEGER CHECK (capacity IS NULL OR capacity >= 0),
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS race_categories_event_sort_idx ON race_categories (event_id, sort_order);
