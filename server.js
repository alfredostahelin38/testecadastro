const path = require('path');
const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const OPENAI_API_URL = 'https://api.openai.com/v1/responses';

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname)));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, model: process.env.OPENAI_MODEL || 'gpt-4.1-mini' });
});

app.post('/api/chat', async (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'OPENAI_API_KEY não configurada no servidor.' });
  }

  const messages = Array.isArray(req.body.messages) ? req.body.messages : [];
  if (messages.length === 0) {
    return res.status(400).json({ error: 'Envie um array "messages" com ao menos 1 mensagem.' });
  }

  const safeMessages = messages
    .filter((message) => message && typeof message.content === 'string')
    .slice(-20);

  try {
    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
        input: safeMessages,
        temperature: 0.7
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || 'Erro ao consultar a OpenAI.'
      });
    }

    const reply = typeof data.output_text === 'string' ? data.output_text.trim() : '';
    if (!reply) {
      return res.status(502).json({ error: 'OpenAI retornou resposta vazia.' });
    }

    return res.json({ reply });
  } catch (error) {
    return res.status(500).json({ error: `Erro interno no servidor: ${error.message}` });
  }
});

app.listen(PORT, () => {
  console.log(`Mark-X Web rodando em http://localhost:${PORT}`);
});
