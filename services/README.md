# Deployable services

The initial service slice contains independently runnable FastAPI applications:
- `engineering-catalogue-service` — tool catalogue/read API.
- `calculation-service` — existing MVP calculator algorithms exposed through a service boundary.
- `document-service` — isolated upload/download bootstrap.

Each service has its own dependency manifest, Dockerfile, HTTP process and health endpoints. The shared `engineering_service` package is limited to technical request/health plumbing; it must not contain domain models or shared database entities.

## Run locally
From repository root, use:
```bash
docker compose -f platform/docker-compose.yml up --build
```

Service OpenAPI pages:
- Catalogue: http://localhost:8101/docs
- Calculation: http://localhost:8102/docs
- Document: http://localhost:8103/docs

## Current boundaries
These are real service processes, but not yet enterprise production services. Identity, authorization, tenant isolation, persistent document metadata, PostgreSQL migrations, private object storage, event publishing, rate limits and service-to-service authentication are follow-up implementation gates. Do not expose the document service publicly or store confidential customer documents until those gates are complete.
