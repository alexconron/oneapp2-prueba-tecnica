PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS responses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    motivation_text TEXT,
    favorite_language TEXT NOT NULL
        CHECK (favorite_language IN ('JavaScript', 'Python', 'Java', 'C#', 'Otro')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_responses_created_at ON responses (created_at DESC);