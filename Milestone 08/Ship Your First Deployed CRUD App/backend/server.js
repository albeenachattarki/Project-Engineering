const path = require('path');
const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
require('dotenv').config();

const app = express();
const port = Number(process.env.PORT) || 3000;
const databasePath = process.env.DATABASE_PATH || path.join(__dirname, 'data.sqlite');
const db = new Database(databasePath);

db.pragma('journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS bugs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    context TEXT NOT NULL,
    solution TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'solved')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

app.use(cors());
app.use(express.json({ limit: '50kb' }));

function validateBug(payload) {
  const title = typeof payload.title === 'string' ? payload.title.trim() : '';
  const context = typeof payload.context === 'string' ? payload.context.trim() : '';
  const solution = typeof payload.solution === 'string' ? payload.solution.trim() : '';
  const status = payload.status === 'solved' ? 'solved' : 'open';
  const errors = {};

  if (!title) errors.title = 'Add a short title for the bug.';
  if (title.length > 120) errors.title = 'Title must be 120 characters or fewer.';
  if (!context) errors.context = 'Describe where or why the bug appeared.';
  if (context.length > 1000) errors.context = 'Context must be 1,000 characters or fewer.';
  if (solution.length > 2000) errors.solution = 'Solution must be 2,000 characters or fewer.';

  return { values: { title, context, solution, status }, errors };
}

function getBug(id) {
  return db.prepare('SELECT * FROM bugs WHERE id = ?').get(id);
}

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// Create: save a new learning bug.
app.post('/bugs', (req, res) => {
  const { values, errors } = validateBug(req.body || {});
  if (Object.keys(errors).length) return res.status(400).json({ errors });

  const result = db.prepare(`
    INSERT INTO bugs (title, context, solution, status)
    VALUES (@title, @context, @solution, @status)
  `).run(values);

  return res.status(201).json(getBug(result.lastInsertRowid));
});

// Read: return newest bugs first so the latest learning is immediately visible.
app.get('/bugs', (_req, res) => {
  const bugs = db.prepare('SELECT * FROM bugs ORDER BY created_at DESC, id DESC').all();
  res.json(bugs);
});

// Update: revise a bug record or mark it solved.
app.put('/bugs/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: 'Bug id must be a positive integer.' });
  if (!getBug(id)) return res.status(404).json({ error: 'Bug not found.' });

  const { values, errors } = validateBug(req.body || {});
  if (Object.keys(errors).length) return res.status(400).json({ errors });

  db.prepare(`
    UPDATE bugs
    SET title = @title, context = @context, solution = @solution,
        status = @status, updated_at = CURRENT_TIMESTAMP
    WHERE id = @id
  `).run({ ...values, id });

  return res.json(getBug(id));
});

// Delete: permanently remove a bug that is no longer useful.
app.delete('/bugs/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: 'Bug id must be a positive integer.' });

  const result = db.prepare('DELETE FROM bugs WHERE id = ?').run(id);
  if (!result.changes) return res.status(404).json({ error: 'Bug not found.' });

  res.status(204).send();
});

app.use((_req, res) => res.status(404).json({ error: 'Route not found.' }));
app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && error.status === 400 && error.body) {
    return res.status(400).json({ error: 'Request body must be valid JSON.' });
  }
  console.error(error);
  return res.status(500).json({ error: 'Unexpected server error.' });
});

const server = app.listen(port, () => {
  console.log(`Learning Bug Log API listening on port ${port}`);
});

function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
