# Buglight — Learning Bug Log

## What It Is

Buglight is a full-stack web app that lets me record the bugs I encounter while learning, keep the context and solution together, and mark each problem as open or solved.

## The Problem It Solves

When I solve a confusing bug during a study session, I often remember the relief but forget the exact error, context, and fix the next time a similar problem appears. Buglight gives me one small, persistent place to capture that debugging breakthrough so I can reference it instead of starting from zero.

## What I Intentionally Excluded

- **User authentication:** this is a personal MVP, so adding sessions or JWT would introduce account, authorization, and password-management complexity without improving the single-user workflow being tested here.
- **Full-text search:** the current scope focuses on reliable CRUD and a readable history; search can be added later after real entries reveal the right filtering needs.

## Tech Stack

- **Backend:** Node.js, Express, better-sqlite3, and CORS
- **Frontend:** Vanilla HTML, CSS, and JavaScript
- **Database:** SQLite persisted in `backend/data.sqlite`
- **Deployment target:** Render for the backend and Netlify or GitHub Pages for the frontend

## Data Model and CRUD Routes

Each bug record contains a title, context, optional solution, status, and timestamps. The four required operations map directly to the entity:

| Operation | Method | Route | Meaning |
| --- | --- | --- | --- |
| Create | `POST` | `/bugs` | Save a new debugging lesson |
| Read | `GET` | `/bugs` | Show the newest lessons first |
| Update | `PUT` | `/bugs/:id` | Correct a lesson or mark it solved |
| Delete | `DELETE` | `/bugs/:id` | Remove an entry that is no longer useful |

The API also exposes `GET /health` so a deployment can be checked without opening the frontend.

## Run Locally

```bash
cd backend
npm install
npm start
```

Then open `frontend/index.html` in a browser. The local frontend points to `http://localhost:3000` by default. For a static host, replace `BACKEND_URL` at the top of `frontend/app.js` with the deployed backend URL before publishing.

## Deployment

For Render, create a Web Service connected to this repository with the following settings:

| Setting | Value |
| --- | --- |
| Root directory | `Milestone 08/Ship Your First Deployed CRUD App/backend` |
| Build command | `npm install` |
| Start command | `npm start` |
| Environment variable | `PORT=3000` |

After deployment, verify that the service returns `{ "status": "ok" }` at `/health`. For the frontend, publish the `frontend` directory through Netlify or configure GitHub Pages to serve that directory. Update `BACKEND_URL` before publishing the static frontend.

**Frontend:** Pending deployment URL

**Backend:** Pending deployment URL

## Verification Checklist

The app was designed and tested around the required sequence: create a bug, refresh to verify persistence, edit its fields, mark it solved, and delete it. Empty required fields and malformed identifiers return useful errors instead of silently failing. The frontend shows loading, empty, and backend-error states.

## Submission

- **GitHub PR URL:** Pending repository publication
- **Google Drive video URL:** Pending recording and upload

The demonstration video should show the live frontend performing all four operations, explain why the backend uses a small SQLite table and explicit validation, and state the personal problem in the creator’s own words.
