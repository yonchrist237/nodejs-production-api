# Node.js Production API

![CI](https://github.com/yonchrist237/nodejs-production-api/actions/workflows/ci.yml/badge.svg)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

A production-ready Node.js REST API template: structured logging, health/readiness probes, graceful shutdown, multi-stage Docker builds, and a fully automated CI/CD pipeline.

## Features

- Structured JSON logging - drops straight into Loki/ELK/CloudWatch
- `/health` and `/ready` probes - built for Kubernetes liveness/readiness checks
- Graceful shutdown - drains connections on SIGTERM (essential for rolling deploys)
- Multi-stage hardened Dockerfile - non-root user, minimal attack surface
- CI/CD - test on every PR, build and push to GHCR on merge
- Dependabot - automated dependency update PRs

## Quick Start

```bash
npm install
npm test
npm start                  # http://localhost:3000

# or with Docker
docker compose up --build
```

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Liveness probe |
| GET | `/ready` | Readiness probe |
| GET | `/api/v1/users` | List users |
| GET | `/api/v1/users/:id` | Get one user |
| POST | `/api/v1/users` | Create user `{name, email}` |
| DELETE | `/api/v1/users/:id` | Delete user |

## Project Structure

```
src/
  config.js            # env-driven configuration
  server.js            # bootstrap + graceful shutdown
  app.js               # express app, error handling
  middleware/logger.js # structured JSON logger
  routes/users.js      # REST endpoints
tests/api.test.js      # integration tests (node:test)
Dockerfile             # multi-stage, non-root, healthcheck
docker-compose.yml
.github/workflows/ci.yml
```

## Deployment

CI publishes images to `ghcr.io/yonchrist237/nodejs-production-api`. Deploy with the [kubernetes manifests](https://github.com/yonchrist237/kubernetes-webapp-deploy) from my other repo.

---

**Author:** Christian Tibeng - [MIT License](LICENSE)
