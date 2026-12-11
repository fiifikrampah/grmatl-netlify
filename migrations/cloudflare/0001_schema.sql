PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS admin_users (
  id TEXT PRIMARY KEY NOT NULL,
  email TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE UNIQUE INDEX IF NOT EXISTS admin_users_email_idx ON admin_users (email COLLATE NOCASE);

CREATE TABLE IF NOT EXISTS beat (
  id INTEGER PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS blog_amens (
  slug TEXT PRIMARY KEY NOT NULL,
  count INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS connect_submissions (
  id TEXT PRIMARY KEY NOT NULL,
  form_type TEXT NOT NULL,
  submission_data TEXT NOT NULL CHECK (json_valid(submission_data)),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX IF NOT EXISTS connect_submissions_type_created_idx ON connect_submissions (form_type, created_at DESC);

CREATE TABLE IF NOT EXISTS event_responses (
  id TEXT PRIMARY KEY NOT NULL,
  event_slug TEXT NOT NULL,
  response_data TEXT NOT NULL CHECK (json_valid(response_data)),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX IF NOT EXISTS event_responses_slug_created_idx ON event_responses (event_slug, created_at DESC);

CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY NOT NULL,
  slug TEXT,
  title TEXT,
  subtitle TEXT,
  description TEXT,
  date_text TEXT,
  event_date TEXT,
  location TEXT,
  highlights TEXT CHECK (highlights IS NULL OR json_valid(highlights)),
  additional_sections TEXT CHECK (additional_sections IS NULL OR json_valid(additional_sections)),
  is_registration_open INTEGER DEFAULT 1 CHECK (is_registration_open IN (0, 1)),
  form_fields TEXT CHECK (form_fields IS NULL OR json_valid(form_fields)),
  success_message TEXT,
  success_url TEXT,
  created_at TEXT,
  updated_at TEXT
);
