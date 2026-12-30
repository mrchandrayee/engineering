# Engineering Cloud — SaaS Architecture Foundation

## 1. Architecture decision

Start as a **modular monolith**: one Next.js application and one FastAPI application, with explicit module boundaries. Do not split into microservices until scale, team ownership, or independent deployment requirements justify it.

The current MVP remains functional during this foundation phase. Existing public routes and API paths are compatibility contracts:
- Frontend: `/`, `/dashboard`, `/tools`, `/tools/beam`, `/tools/concrete`, `/tools/interpolation`, `/library`, `/login`
- Backend: `/health`, `/api/v1/tools`, `/api/v1/calculators/*`, `/api/v1/calculations`, `/api/v1/library/*`

## 2. Target repository layout

```text
engineering/
├── README.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── SAAS_ARCHITECTURE.md
│   ├── PRODUCT_SCOPE.md
│   ├── CALCULATION_ASSUMPTIONS.md
│   └── modules/
│       ├── ENGINEERING.md
│       ├── LEARNING.md
│       └── SAAS_CORE.md
├── frontend/
│   ├── app/                    # Route composition only; preserve existing URLs
│   ├── components/
│   │   ├── layout/
│   │   ├── engineering/
│   │   └── shared/
│   ├── features/
│   │   ├── auth/
│   │   ├── workspace/
│   │   ├── engineering/
│   │   ├── library/
│   │   ├── tutorials/
│   │   ├── courses/
│   │   ├── lessons/
│   │   ├── trainers/
│   │   ├── programs/
│   │   ├── assessments/
│   │   └── certificates/
│   ├── lib/
│   ├── services/
│   └── types/
└── backend/
    ├── app/
    │   ├── core/               # settings, DB, security, tenant context
    │   ├── api/v1/             # versioned routers
    │   ├── modules/
    │   │   ├── identity/
    │   │   ├── tenants/
    │   │   ├── engineering/
    │   │   ├── calculations/
    │   │   ├── library/
    │   │   ├── tutorials/
    │   │   ├── courses/
    │   │   ├── lessons/
    │   │   ├── trainers/
    │   │   ├── programs/
    │   │   ├── assessments/
    │   │   ├── certificates/
    │   │   └── entitlements/
    │   ├── shared/
    │   └── main.py
    ├── migrations/
    └── tests/
```

This is the **target boundary**, not a claim that all listed modules already exist. New module directories should be introduced when their first vertical slice is implemented; avoid empty scaffolding that has no owner or behavior.

## 3. Product domains

### Engineering
Calculator catalogue, calculation execution, calculation history, projects, engineering files, reports and future structural-analysis tools. Calculation engines must be pure, independently testable Python services with explicit units, assumptions, validation, version and benchmark fixtures.

### Learning
Tutorial articles, course catalogue, course curriculum, video lessons, lesson progress, bookmarks, quizzes/assessments, training programs, batches, trainer profiles, trainer availability, bookings, attendance and certificates.

### SaaS core
Users, tenants/workspaces, memberships, roles, permissions, audit events, feature entitlements, usage metering, notifications and platform administration.

## 4. Tenant and access model

Initial tenant types: personal workspace, trainer workspace, institute workspace and organization workspace.

Core rules:
- Every tenant-owned record carries a non-null `tenant_id` (or an explicit documented global/public ownership model).
- Resolve tenant context from authenticated membership; never trust a client-supplied tenant ID by itself.
- Enforce tenant scope in service/query layers and test cross-tenant access denial.
- Platform-level roles are separate from tenant roles.
- Suggested tenant roles: owner, admin, instructor/trainer, learner/student, engineer/member, content editor.
- A user can have more than one membership and role across tenants.
- Public course/tutorial content must be explicitly marked public; unpublished or tenant-private content remains scoped.

Authentication is not implemented by this architecture document. Until real authentication and authorization are shipped, existing MVP endpoints must be treated as demo-only and not exposed with private customer data.

## 5. Persistence and storage

Recommended production baseline:
- PostgreSQL as primary relational database.
- SQLAlchemy 2.x models and Alembic migrations.
- SQLite only for local development or isolated tests.
- Private object storage for documents and video source files; store metadata and object keys in PostgreSQL.
- Signed, short-lived download/playback URLs after authorization.
- Redis and background workers only when async workloads (video processing, reports, notifications, long solver jobs) require them.

Do not run schema creation with `Base.metadata.create_all()` as the production migration strategy. Introduce reviewed, reversible Alembic migrations before evolving shared production data.

## 6. API conventions

- Prefix application APIs with `/api/v1`.
- Keep route handlers thin: parse/authenticate, call a module service, serialize response.
- Use Pydantic request/response schemas; do not expose ORM objects directly.
- Standardize pagination, filtering, sorting, validation errors and request IDs.
- Add idempotency for operations that create bookings, enrolments or payment-related records.
- Never return local filesystem paths or storage secrets.
- Maintain compatibility for current MVP endpoints while moving their implementation behind routers/services.

## 7. Commercial readiness without payment activation

Create the entitlement boundary before billing:
- Plans and feature definitions.
- Tenant/user entitlements and usage limits.
- Entitlement checks at service boundaries.
- Usage events for calculator runs, storage and learning activity.
- A billing-provider adapter interface reserved for later.

Do not add a payment gateway, collect payment details, or label subscriptions as active until billing is explicitly implemented and tested. Initial plan catalogue may be informational only.

## 8. Security and operational baseline

Before real customers:
- Password hashing and secure session lifecycle; email verification and recovery.
- Role/permission checks on every protected endpoint.
- Tenant isolation tests, upload authorization and private object storage.
- File extension, content signature, size and malware checks.
- Rate limits, CORS allowlist, HTTPS, secure headers and secret management.
- Structured logs, audit trail, backups, restore drills, monitoring and error reporting.
- CI checks for formatting, lint, type checking, unit tests and build.
- Engineering calculator benchmark tests and independent engineering review.

## 9. Implementation sequence

1. **Foundation:** configuration, migrations, PostgreSQL support, API router composition, tests, CI, error handling and current-route compatibility.
2. **Identity and SaaS core:** authentication, tenants, memberships, roles, permissions and tenant-aware data ownership.
3. **Engineering workspace:** move current calculators/history/library behind module services; secure resource ownership; add projects and exportable reports.
4. **Learning MVP:** public tutorials/catalogue, courses/curriculum, video lesson metadata, enrolments and student learning dashboard.
5. **Trainer/program operations:** trainer profiles, availability, booking requests, program batches, attendance, assignments and assessments.
6. **Certificates and commercial layer:** verifiable certificates, entitlements, usage metering; payment integration remains a separately approved milestone.

## 10. Definition of done for each module

A module is not complete merely because pages or tables exist. Each vertical slice must include:
- User journey and role/tenant access matrix.
- Database migration and indexes.
- API schemas, validation and service layer.
- Frontend states: loading, empty, error, success and unauthorized.
- Unit/integration tests including tenant isolation when applicable.
- Audit/event behavior for sensitive changes.
- Documentation and observable health/operational behavior.
