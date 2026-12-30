# API contracts

Each service publishes OpenAPI at `/openapi.json`. Versioned checked-in specs will be generated and reviewed in contract CI as API boundaries stabilize. Keep legacy `backend/` endpoints until frontend consumers are migrated and regression tests pass.
