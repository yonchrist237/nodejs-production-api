# Changelog

All notable changes to this project are documented here.

## [1.2.0] - 2026-11-18
- Add structured JSON request logging middleware
- Add graceful shutdown handling (SIGINT/SIGTERM)
- Harden Dockerfile: non-root user, healthcheck start period
- Add Dependabot for npm and GitHub Actions

## [1.1.0] - 2026-10-02
- Add /ready readiness probe endpoint
- Add docker-compose.yml for local production-like runs
- Centralized error handler - no stack traces leak in production

## [1.0.0] - 2026-08-21
- Initial release: REST API with users CRUD, tests, CI/CD pipeline
