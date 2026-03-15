// L2 — Namespace require of express, basic usage
// Expected: depends on which express symbol the advisory targets
const express = require('express');
const config = require('./config');
const { validateToken } = require('./auth');
const { renderWelcome } = require('./templates');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/welcome', (req, res) => {
  const token = req.headers.authorization;
  const user = validateToken(token);
  if (!user) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  const html = renderWelcome(user.name, 'RepozZero');
  res.send(html);
});

app.listen(config.port, config.host, () => {
  console.log(`listening on ${config.host}:${config.port}`);
});
