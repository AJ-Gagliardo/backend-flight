-- Separate table preserves lesson 5's characters and enables ownership.
CREATE TABLE IF NOT EXISTS users (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email VARCHAR(254) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS owned_characters (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(80) NOT NULL CHECK (length(trim(name)) > 0),
  hp INTEGER NOT NULL CHECK (hp BETWEEN 0 AND 1000)
);
CREATE INDEX IF NOT EXISTS owned_characters_owner_idx ON owned_characters(owner_id);
