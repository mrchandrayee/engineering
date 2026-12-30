# Engineering Cloud — Independent Engineering & Learning SaaS

Engineering Cloud is an independent platform for civil/structural engineering utilities, professional learning and Growth-as-a-Service workflows. It uses its own frontend, backend and calculation implementations; it does not depend on SkyCiv APIs, SDKs, solvers, credentials, source code or proprietary assets.

## Current MVP and migration state
- Existing `frontend/`: Next.js 15, React 19 and TypeScript workspace UI.
- Existing `backend/`: legacy FastAPI API, SQLAlchemy persistence and SQLite default for local MVP.
- Existing capabilities: linear interpolation, concrete volume estimation, basic simply supported beam/full-span UDL calculation, calculation history and engineering resource library.
- New runtime foundation: independent Engineering Catalogue, Calculation Execution and Document/Library FastAPI services under `services/`.
- New local runtime: `platform/docker-compose.yml`.
- New Kubernetes base: `platform/kubernetes/base/`.
- New per-service CI: `.github/workflows/services-ci.yml`.

The legacy backend and frontend remain the current integrated application path. New services are not yet wired behind a gateway/BFF; preserve existing UI and API contracts while migrating one capability at a time.

## Run the new services locally
Requires Docker Engine and Docker Compose v2. From the repository root:

```bash
docker compose -f platform/docker-compose.yml up --build
```

- Catalogue OpenAPI: http://localhost:8101/docs
- Calculation OpenAPI: http://localhost:8102/docs
- Document OpenAPI: http://localhost:8103/docs

Health endpoints on each service: `/health`, `/health/live`, `/health/ready`.

## Legacy application local development

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Set `NEXT_PUBLIC_API_URL=http://localhost:8000` in `frontend/.env.local`.

## Repository map
- `frontend/`, `backend/`: preserved legacy MVP, compatibility path.
- `services/`: independently deployable business services and limited shared technical plumbing.
- `contracts/`: API and event contract conventions.
- `platform/`: local Compose and Kubernetes deployment foundation.
- `tests/`: contract and integration test locations.
- `docs/`: product, architecture and delivery documentation.

## Production-readiness boundary
The initial service containers are executable foundations, not production-ready customer services. Identity/authentication, authorization, tenant isolation, PostgreSQL/Alembic migrations, persistent document metadata, malware scanning, private object storage and signed downloads, gateway/BFF routing, event broker/outbox, centralized observability, secrets and backup/DR are not complete. Do not expose these bootstrap services publicly or store confidential customer files until the relevant security and persistence controls are implemented and tested.

Payment processing is intentionally not enabled. Entitlements and usage metering should precede any separately approved billing milestone.

## Product and architecture
- [Complete product blueprint](docs/COMPLETE_PRODUCT_BLUEPRINT.md)
- [Microservices and infrastructure architecture](docs/MICROSERVICES_PLATFORM_ARCHITECTURE.md)
- [SaaS architecture foundation](docs/SAAS_ARCHITECTURE.md)
- [Implementation status](docs/IMPLEMENTATION_STATUS.md)
- [Implementation backlog](docs/IMPLEMENTATION_BACKLOG.md)

## Delivery principles
- Domain-oriented microservices are the target; activate only services with a real vertical slice.
- Every service owns its data and deployment lifecycle; no cross-service table writes.
- Preserve legacy API routes until automated compatibility tests pass.
- Do not claim tenant isolation, authentication or production readiness until implemented and tested.
- Treat engineering outputs as calculation assistance with documented assumptions and qualified engineering review.
