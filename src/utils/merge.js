const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_MERGE_DEPTH = 100;
const hasOwn = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

function mergeInternal(target, source, depth) {
  if (depth > MAX_MERGE_DEPTH) {
    throw new RangeError('deepMerge: maximum nesting depth exceeded');
  }
  if (target === null || typeof target !== 'object') {
    throw new TypeError('deepMerge: target must be a non-null object');
  }
  if (source === null || source === undefined || typeof source !== 'object') {
    return target;
  }

  // Only own enumerable keys are processed (no inherited properties).
  for (const key of Object.keys(source)) {
    // Fail closed: reject the whole operation on dangerous keys.
    if (FORBIDDEN_KEYS.has(key)) {
      throw new Error('deepMerge: forbidden key detected: ' + key);
    }

    const value = source[key];

    if (value !== null && typeof value === 'object') {
      // Reuse only an OWN object property of target, never an inherited one.
      const existing = hasOwn(target, key) ? target[key] : undefined;
      const next = (existing !== null && typeof existing === 'object') ? existing : {};
      target[key] = mergeInternal(next, value, depth + 1);
    } else {
      target[key] = value;
    }
  }
  return target;
}

function deepMerge(target, source) {
  return mergeInternal(target, source, 0);
}
module.exports = { deepMerge };
