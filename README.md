# Engineering Cloud — Independent Engineering & Learning SaaS

Engineering Cloud is an independent platform for civil/structural engineering utilities and professional learning. It uses its own frontend, backend and calculation implementations; it does not depend on SkyCiv APIs, SDKs, solvers, credentials, source code or proprietary assets.

## Current MVP
- Next.js 15, React 19 and TypeScript frontend.
- FastAPI backend and SQLAlchemy persistence (SQLite default for local MVP).
- Linear interpolation, concrete volume estimation and a basic simply supported beam/full-span UDL calculation.
- Engineering resource library with upload/list/download endpoints.
- Calculation history and API health/catalogue endpoints.

The existing MVP is a demo foundation, not a production multi-tenant service. Login is not real authentication, tenant isolation and role enforcement are not implemented, and uploaded library resources are not protected by customer identity. Do not store customer-confidential files or use this build as a public production service until the security foundation is implemented.

## Planned product domains
1. **Engineering workspace** — calculators, projects, calculation history, technical library and reports.
2. **Learning** — tutorials, engineering courses, video lessons, student progress, personal trainers and training programs.
3. **SaaS core** — users, tenants/workspaces, memberships, roles, permissions, audit events and feature entitlements.

## Local development

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```
Windows PowerShell activation: `.venv\\Scripts\\Activate.ps1`.

API docs: http://localhost:8000/docs

### Frontend
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```
Open http://localhost:3000.

Frontend environment:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Backend environment (optional):
```env
DATABASE_URL=sqlite:///./engineering_cloud.db
UPLOAD_DIR=./uploads
MAX_UPLOAD_MB=20
CORS_ORIGINS=http://localhost:3000
```

## Product and architecture blueprint
- [Complete product blueprint — Engineering SaaS + Growth-as-a-Service](docs/COMPLETE_PRODUCT_BLUEPRINT.md)
- [Enterprise microservices & infrastructure blueprint](docs/MICROSERVICES_PLATFORM_ARCHITECTURE.md)
- [SaaS architecture foundation](docs/SAAS_ARCHITECTURE.md)
- [Production implementation backlog](docs/IMPLEMENTATION_BACKLOG.md)

## Architecture documentation
- [SaaS architecture foundation](docs/SAAS_ARCHITECTURE.md)
- [Engineering module boundary](docs/modules/ENGINEERING.md)
- [Learning module boundary](docs/modules/LEARNING.md)
- [SaaS core module boundary](docs/modules/SAAS_CORE.md)
- [Current architecture](docs/ARCHITECTURE.md)
- [Product scope](docs/PRODUCT_SCOPE.md)
- [Calculation assumptions](docs/CALCULATION_ASSUMPTIONS.md)

## Delivery principles
- Modular monolith first; do not prematurely split into microservices.
- Preserve existing public routes and API contracts during refactoring.
- Introduce PostgreSQL and Alembic migrations before production data.
- Derive tenant context from authenticated membership; enforce tenant scope server-side.
- Keep course/video content and uploaded files private unless explicitly published.
- Prepare feature entitlements and usage metering before connecting payment processing.
- Do not activate payments or subscription billing until separately implemented and approved.
- Treat engineering outputs as calculation assistance, with documented assumptions and qualified engineering review.
