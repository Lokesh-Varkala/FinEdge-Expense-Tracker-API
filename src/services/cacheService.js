// src/services/cacheService.js
const ttlMs = Number(process.env.CACHE_TTL_MS) || 30000; // 30s

const store = new Map(); // key -> { value, expiresAt }

function set(key, value) {
  const expiresAt = Date.now() + ttlMs;
  store.set(key, { value, expiresAt });
}

function get(key) {
  const entry = store.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    store.delete(key);
    return null;
  }
  return entry.value;
}

module.exports = {
  set,
  get,
};
