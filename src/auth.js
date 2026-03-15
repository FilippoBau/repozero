// L2 — Namespace require + member access of vulnerable symbols
// Expected: REACHABLE (verify/sign are vulnerable in GHSA-hjrf-2m68-5959)
const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || 'dev-secret';

function createToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '1h' });
}

function validateToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch (err) {
    return null;
  }
}

module.exports = { createToken, validateToken };
