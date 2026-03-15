// L4 — CommonJS destructured import of vulnerable symbol
// Expected: REACHABLE (Cookie.parse is the vulnerable function in GHSA-72xf-g2v4-qvf3)
const { Cookie } = require('tough-cookie');

function parseCookieHeader(header) {
  const cookie = Cookie.parse(header);
  if (!cookie) {
    return null;
  }
  return {
    name: cookie.key,
    value: cookie.value,
    domain: cookie.domain,
  };
}

module.exports = { parseCookieHeader };
