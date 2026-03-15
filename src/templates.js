// L4 — CommonJS destructured import of vulnerable symbol
// Expected: REACHABLE (_.template is vulnerable in GHSA-jf85-cpcp-j695)
const { template } = require('lodash');

const welcomeTemplate = template('Hello, <%= user %>! Welcome to <%= site %>.');

function renderWelcome(user, site) {
  return welcomeTemplate({ user, site });
}

module.exports = { renderWelcome };
