const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fetch = require('node-fetch');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const MODEL = 'openai/gpt-4o-mini';

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/chat', async (req, res) => {
  const { messages } = req.body;
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey || apiKey === 'your-openrouter-api-key-here') {
    return res.status(500).json({ error: 'OPENROUTER_API_KEY is not configured on the server.' });
  }

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages must be a non-empty array.' });
  }

  const validMessages = messages.every(
    (message) =>
      message &&
      ['user', 'assistant', 'system'].includes(message.role) &&
      typeof message.content === 'string' &&
      message.content.trim().length > 0,
  );

  if (!validMessages) {
    return res.status(400).json({ error: 'Each message must have a valid role and non-empty content.' });
  }

  try {
    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.APP_URL || 'http://localhost:3000',
        'X-Title': 'Secure AI Chatbot',
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const providerError = data?.error?.message || 'The AI provider returned an error.';
      return res.status(response.status).json({ error: providerError });
    }

    const reply = data?.choices?.[0]?.message?.content;
    if (typeof reply !== 'string' || reply.trim().length === 0) {
      return res.status(502).json({ error: 'The AI provider returned an empty response.' });
    }

    return res.json({ reply });
  } catch (error) {
    console.error('Chat request failed:', error.message);
    return res.status(502).json({ error: 'Unable to reach the AI provider. Please try again.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
