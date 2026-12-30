# Engineering Cloud — Implementation status

This branch adds the first independently runnable microservice runtime slice while preserving the legacy frontend/backend compatibility MVP.

Implemented: separate Engineering Catalogue, Calculation Execution and Document/Library FastAPI processes; individual dependency manifests and Dockerfiles; shared technical health/request-ID middleware; Docker Compose; Kubernetes base manifests and probes; service CI; initial API/event-contract guidance.

Not production-ready: identity/authentication/authorization, tenant isolation, PostgreSQL/Alembic, durable document metadata, malware scanning, private object storage and signed downloads, gateway/BFF routing, event broker/outbox, observability, secrets, policies, backups, cluster provisioning, TLS, autoscaling, multi-zone and DR.

The legacy API remains the frontend integration point. Do not expose bootstrap services publicly until the security and persistence gates are implemented.