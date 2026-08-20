# AI Chatbot

## What I Built

A minimal AI chatbot with a vanilla JavaScript frontend and a Node.js Express backend. The frontend maintains the complete conversation history, sends it to the backend, and renders the assistant response. The backend validates the request, calls the AI provider, and returns only the generated reply.

## API and Model

**API:** OpenRouter Chat Completions API  
**Model:** `openai/gpt-4o-mini`

**Why backend only:** The API call is made from the backend because a key embedded in frontend JavaScript can be read by anyone through page source, browser DevTools, or the Network panel and then abused to make requests against the account. The backend keeps `OPENROUTER_API_KEY` in an environment variable and never sends it to the browser.

**Fallback provider:** Google Gemini API. To switch providers, change the request base URL to `https://generativelanguage.googleapis.com/v1beta/openai/` and change the model name to a Gemini model such as `gemini-1.5-flash`; the request structure and frontend flow remain the same.

## Conversation Context

The browser stores messages as `{ role, content }` objects. Each request sends the full array, including previous assistant replies, so follow-up questions can be answered with context from the current session.

## Live Deployment

**Frontend:** Pending deployment  
**Backend:** Pending deployment

For local development, the frontend calls `http://localhost:3000/chat`. When the frontend is hosted separately, set `window.CHATBOT_BACKEND_URL` before `script.js` loads, or update the default URL in `frontend/script.js` to the deployed backend URL.

## Environment Variables

Create `backend/.env` locally and never commit it:

```env
OPENROUTER_API_KEY=your-actual-openrouter-key
PORT=3000
APP_URL=http://localhost:3000
```

The committed `backend/.env.example` contains placeholders only. The repository ignores `.env` files so credentials are not pushed to GitHub.

## Run Locally

From the challenge directory:

```bash
cd backend
npm install
npm start
```

Then open `frontend/index.html` through a local static-file server, such as VS Code Live Server, while the backend is running on port `3000`. Type a question, wait for the response, and ask a contextual follow-up such as “Can you give me an example of that?”

## Deployment Configuration

For a Node.js service on Render, use `cd backend && npm install` as the build command and `cd backend && npm start` as the start command. Set `OPENROUTER_API_KEY` and `APP_URL` as server-side environment variables. Host the `frontend/` directory on Netlify or another static host, then configure its backend URL to point to the deployed Render service.

## Submission

1. GitHub pull request link.
2. Google Drive video link shared as “Anyone with the link can view.”
