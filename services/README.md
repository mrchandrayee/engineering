# Independently deployable services

Initial runnable processes: `engineering-catalogue-service`, `calculation-service`, and `document-service`. Each has its own requirements and Dockerfile. Shared code is limited to technical HTTP health/request-ID middleware; no domain models or shared DB entities belong there.

Run from repository root: `docker compose -f platform/docker-compose.yml up --build`.
- Catalogue: http://localhost:8101/docs
- Calculation: http://localhost:8102/docs
- Document: http://localhost:8103/docs

These are bootstrap deployments, not production-ready. Identity, authorization, tenant isolation, PostgreSQL migrations, durable metadata, malware scanning, private object storage, signed URLs, observability and service-to-service security are not complete. Do not expose the document service publicly or upload confidential files.
