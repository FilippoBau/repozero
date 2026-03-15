// L1 — ES module named import of vulnerable symbol
// Expected: REACHABLE (Cookie is the vulnerable class)
import { Cookie, CookieJar } from 'tough-cookie';

export function parseAndStore(header, url) {
  const cookie = Cookie.parse(header);
  const jar = new CookieJar();
  jar.setCookieSync(cookie, url);
  return jar;
}
