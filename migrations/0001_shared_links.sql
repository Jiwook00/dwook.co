CREATE TABLE IF NOT EXISTS shared_links (
  code TEXT PRIMARY KEY NOT NULL,
  company TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS link_visits (
  id INTEGER PRIMARY KEY,
  code TEXT NOT NULL REFERENCES shared_links (code),
  visited_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS link_visits_by_code
  ON link_visits (code, visited_at);
