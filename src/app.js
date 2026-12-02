"use strict";

const express = require("express");
const logger = require("./middleware/logger");
const usersRouter = require("./routes/users");

const app = express();
app.use(express.json());
app.use(logger.requestLogger);

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "nodejs-production-api",
    version: "1.2.0",
    uptime_s: Math.round(process.uptime()),
  });
});

app.get("/ready", (req, res) => {
  // readiness probe - extend with db connectivity checks
  res.json({ ready: true });
});

app.use("/api/v1/users", usersRouter);

app.use((req, res) => res.status(404).json({ error: "not_found" }));

// centralized error handler - never leak stack traces in production
app.use((err, req, res, next) => {
  logger.error("unhandled_error", { message: err.message });
  res.status(500).json({ error: "internal_error" });
});

module.exports = app;