// L2 — Namespace require + member access, but NOT the vulnerable symbol
// Expected: UNREACHABLE or INDETERMINATE (uses lodash but only safe functions)
const _ = require('lodash');

function uniqueSorted(arr) {
  return _.sortBy(_.uniq(arr));
}

function deepClone(obj) {
  return _.cloneDeep(obj);
}

function pick(obj, keys) {
  return _.pick(obj, keys);
}

module.exports = { uniqueSorted, deepClone, pick };
