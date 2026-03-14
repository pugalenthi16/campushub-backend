const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const API_KEY = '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';

app.get('/', (req, res) => {
  res.json({ status: 'CampusHub AI Backend Running!' });
});

app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 1000,
        system: 'You are a helpful CSE tutor for SSM College students. Answer academic doubts clearly and concisely about Data Structures, Algorithms, DBMS, OS, Networks, OOP Java. Keep answers short and student-friendly.',
        messages: messages
      })
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`CampusHub Backend running on port ${PORT}`));
