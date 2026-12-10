CREATE TABLE IF NOT EXISTS owner_links (
  hash TEXT PRIMARY KEY,
  expires INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS visitors (
  id TEXT PRIMARY KEY,
  last_at INTEGER NOT NULL DEFAULT 0,
  day TEXT NOT NULL DEFAULT '',
  today INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL DEFAULT 0,
  excluded INTEGER NOT NULL DEFAULT 0,
  session_hash TEXT,
  expires INTEGER
);

CREATE TABLE IF NOT EXISTS totals (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  day TEXT NOT NULL,
  today INTEGER NOT NULL,
  total INTEGER NOT NULL
);
INSERT OR IGNORE INTO totals VALUES (1, '', 0, 0);

CREATE TRIGGER IF NOT EXISTS first_visit AFTER INSERT ON visitors WHEN NEW.total > 0
BEGIN
  UPDATE totals SET today = CASE WHEN day = NEW.day THEN today + 1 ELSE 1 END,
                    day = NEW.day, total = total + 1 WHERE id = 1;
END;

CREATE TRIGGER IF NOT EXISTS next_visit AFTER UPDATE OF total ON visitors
BEGIN
  UPDATE totals SET
    today = CASE WHEN NEW.excluded = 1 THEN today - CASE WHEN day = OLD.day THEN OLD.today ELSE 0 END
                 WHEN day = NEW.day THEN today + 1 ELSE 1 END,
    day = CASE WHEN NEW.excluded = 1 THEN day ELSE NEW.day END,
    total = total + NEW.total - OLD.total WHERE id = 1;
END;
