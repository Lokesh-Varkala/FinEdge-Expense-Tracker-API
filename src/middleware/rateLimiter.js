// src/middleware/rateLimiter.js
const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS) || 60000; // 1 min
const maxReq = Number(process.env.RATE_LIMIT_MAX) || 100;

const ipStore = new Map(); // { ip: { count, start } }

module.exports = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress || 'global';
  const now = Date.now();
  const record = ipStore.get(ip) || { count: 0, start: now };

  if (now - record.start > windowMs) {
    // reset window
    record.count = 0;
    record.start = now;
  }

  record.count += 1;
  ipStore.set(ip, record);

  if (record.count > maxReq) {
    return res.status(429).json({ message: 'Too many requests, slow down.' });
  }

  next();
};
