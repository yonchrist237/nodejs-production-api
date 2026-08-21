"use strict";

const app = require("./app");
const config = require("./config");
const logger = require("./middleware/logger");

const server = app.listen(config.port, () => {
  logger.info("server_started", { port: config.port, env: config.env });
});

// graceful shutdown - important for containers and rolling deploys
for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    logger.info("shutdown_signal", { signal: sig });
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10_000).unref();
  });
}
