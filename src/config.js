// L5 — Bare require passed directly to a call (no destructure, no member access)
// Expected: INDETERMINATE (minimist is imported but we can't confirm which symbol)
const args = require('minimist')(process.argv.slice(2));

const config = {
  port: args.port || 3000,
  host: args.host || 'localhost',
  debug: args.debug || false,
};

module.exports = config;
