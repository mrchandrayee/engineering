# API contracts

Each deployable service currently publishes its OpenAPI document from its own `/openapi.json` endpoint. Checked-in, versioned contracts will be generated and reviewed as part of contract CI once the API boundaries stabilize.

Compatibility routes in the legacy `backend/` remain in place during the strangler migration. Do not remove them until frontend and integration consumers have switched and regression tests pass.
