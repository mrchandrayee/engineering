# Architecture

```text
Browser
  |
  v
Next.js 15 / React 19 / TypeScript
  |  REST JSON + multipart upload
  v
FastAPI
  |-- Calculator service layer (pure Python formulas)
  |-- Library resource service
  |-- Calculation history service
  |
  v
SQLite (MVP) + local uploads directory

Future production:
Next.js -> FastAPI -> PostgreSQL + private object storage
                    -> queue/worker for long-running solver jobs
```

## API routes
- `GET /health`
- `GET /api/v1/tools`
- `POST /api/v1/calculators/interpolation`
- `POST /api/v1/calculators/concrete`
- `POST /api/v1/calculators/beam-udl`
- `GET /api/v1/calculations`
- `GET /api/v1/library`
- `POST /api/v1/library` (multipart upload)
- `GET /api/v1/library/{resource_id}/download`

No SkyCiv API is called. No SkyCiv API key is required.
