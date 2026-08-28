"use strict";

// Minimal structured JSON logger - no external dependencies, log-aggregator friendly
const config = require("../config");

const LEVELS = { debug: 10, info: 20, warn: 30, error: 40 };

function log(level, msg, meta = {}) {
  if (LEVELS[level] < LEVELS[config.logLevel]) return;
  const entry = { ts: new Date().toISOString(), level, msg, ...meta };
  const line = JSON.stringify(entry);
  if (level === "error") process.stderr.write(line + "\n");
  else process.stdout.write(line + "\n");
}

module.exports = {
  debug: (m, meta) => log("debug", m, meta),
  info: (m, meta) => log("info", m, meta),
  warn: (m, meta) => log("warn", m, meta),
  error: (m, meta) => log("error", m, meta),
};

module.exports.requestLogger = function requestLogger(req, res, next) {
  const start = Date.now();
  res.on("finish", () => {
    log("info", "http_request", {
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      duration_ms: Date.now() - start,
    });
  });
  next();
};
