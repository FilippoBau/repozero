// L2 — Namespace require + member access, uses non-vulnerable functions
// Expected: UNREACHABLE or INDETERMINATE (semver imported, but vulnerable
// functions like clean/new SemVer not called — only safe ones)
const semver = require('semver');

function isCompatible(version, range) {
  return semver.satisfies(version, range);
}

function compareVersions(a, b) {
  return semver.compare(a, b);
}

module.exports = { isCompatible, compareVersions };
