# Node.js Production API

![CI](https://github.com/yonchrist237/nodejs-production-api/actions/workflows/ci.yml/badge.svg)
![Live](https://img.shields.io/badge/demo-LIVE-brightgreen)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)

**Live API:** https://nodejs-production-api.onrender.com/health

A production-ready Node.js REST API: structured logging, health/readiness probes, graceful shutdown, multi-stage Docker builds, full CI/CD, and automatic deployment to Render.

## Features

- Structured JSON logging - drops straight into Loki/ELK/CloudWatch
- `/health` and `/ready` probes - built for Kubernetes liveness/readiness checks
- Graceful shutdown - drains connections on SIGTERM (essential for rolling deploys)
- Multi-stage hardened Dockerfile - non-root user, minimal attack surface
- CI/CD - test on every PR, build + push to GHCR on merge, auto-deploy to Render
- Dependabot - automated dependency update PRs

## Live Demo

```bash
# Health check
curl https://nodejs-production-api.onrender.com/health

# Create a user
curl -X POST https://nodejs-production-api.onrender.com/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Your Name","email":"you@example.com"}'

# List users
curl https://nodejs-production-api.onrender.com/api/v1/users