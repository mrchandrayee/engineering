# Engineering Cloud — Civil & Structural Engineering SaaS MVP

A self-owned engineering tools platform inspired by the product category and workflow patterns of cloud engineering software. This project does **not** use SkyCiv's API, SDK, credentials, solver, source code, or proprietary assets.

## Included in this MVP

- Next.js 15 + React 19 + TypeScript frontend
- FastAPI backend with SQLite persistence
- Engineering dashboard and responsive product website
- Three working calculation tools:
  - Linear interpolation
  - Concrete volume estimator
  - Simply supported beam with uniformly distributed load (UDL)
- Engineering library with upload/list/download endpoints
- Calculation history endpoint
- API health and calculator catalogue
- No payment gateway or subscription billing integration
- No third-party engineering solver / AI API integration

## Project structure

- `frontend/` — Next.js application
- `backend/` — FastAPI application
- `docs/` — architecture, formulas, deployment notes

## Run locally

### 1. Backend

```bash
cd backend
python -m venv .venv
# macOS/Linux
source .venv/bin/activate
# Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

API docs: http://localhost:8000/docs

### 2. Frontend

In a second terminal:

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000

## Environment

Frontend `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Backend `.env` (optional):

```env
DATABASE_URL=sqlite:///./engineering_cloud.db
UPLOAD_DIR=./uploads
MAX_UPLOAD_MB=20
```

## Important engineering limitations

The beam tool currently implements an educational/basic case only: a prismatic, simply supported beam under a full-span uniformly distributed load, using SI units and Euler–Bernoulli elastic beam theory. It does not cover point loads, multiple spans, load combinations, lateral-torsional buckling, shear deformation, code checks, or design certification.

The concrete calculator is a quantity estimator, not structural concrete design. The interpolation tool performs linear interpolation only.

All outputs are preliminary calculation assistance. A qualified engineer must independently verify inputs, assumptions, applicable codes, and results before professional use.

## Production hardening before launch

- Replace demo/local SQLite with managed PostgreSQL
- Add verified user authentication, role-based access and audit logs
- Add malware scanning and private object storage for uploaded files
- Add rate limiting, request size limits, CORS allowlist and HTTPS
- Add backups, monitoring, error reporting and CI/CD
- Add engineering review and benchmark test cases for every calculator
- Add licensed standards/documents only
- Configure production secrets; never commit `.env` files
