-- Contact messages for aladdinpop.com (Cloudflare D1).
CREATE TABLE messages (
  id TEXT PRIMARY KEY,            -- AP-XXXXXX (Crockford base32, 6 chars)
  created_at TEXT NOT NULL,       -- ISO UTC
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  topic TEXT NOT NULL CHECK (topic IN ('project','collaboration','question','other')),
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','read','archived','spam')),
  ip_hash TEXT
);
CREATE INDEX idx_messages_created ON messages(created_at DESC);
CREATE INDEX idx_messages_status ON messages(status, created_at DESC);

CREATE TABLE rate_limits (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  window_start INTEGER NOT NULL   -- unix seconds
);
-- country and user_agent are not stored: not needed to reply (data minimisation).
