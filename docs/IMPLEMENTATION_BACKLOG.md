# Implementation Backlog — Production Readiness

This backlog is based on the repository state reviewed for the SaaS foundation branch. Items are not considered complete merely because they are documented here.

## P0 — Before any real customer data
- [ ] Implement real authentication, password hashing, email verification, session expiry and account recovery.
- [ ] Introduce tenant/workspace, membership, role and permission models.
- [ ] Enforce tenant ownership and authorization for calculations, history, library resources and downloads.
- [ ] Make library storage private; authorize upload/list/download; validate file signatures, not only client MIME type; add malware scanning.
- [ ] Remove trust in client-supplied tenant identifiers; derive workspace context from authenticated membership.
- [ ] Add Alembic migrations and stop using `Base.metadata.create_all()` as production schema management.
- [ ] Add PostgreSQL integration tests and backup/restore procedure.
- [ ] Add rate limiting, request correlation, secure headers, HTTPS deployment and production secret handling.

## P1 — Engineering reliability
- [ ] Add unit tests for interpolation, concrete volume and beam UDL edge cases.
- [ ] Add independently sourced reference/benchmark fixtures and engineering review for formulas.
- [ ] Persist calculator version, input units, assumptions and result metadata with every calculation.
- [ ] Add project ownership and project-scoped calculation history.
- [ ] Add upload quotas, storage usage accounting and file retention rules.
- [ ] Add structured API response/error conventions and pagination.

## P1 — Frontend and developer experience
- [ ] Add route-level loading, empty, error and unauthorized states.
- [ ] Add frontend API error boundary and typed request/response schemas.
- [ ] Review `frontend/package.json` lint script: `next lint` may not be supported by this installed Next.js version; adopt a verified ESLint CLI/config command.
- [ ] Add format, lint, typecheck, backend tests and frontend build to CI.
- [ ] Add environment validation and document local, staging and production configuration.

## P2 — Learning MVP
- [ ] Tutorial catalogue and article publishing workflow.
- [ ] Course catalogue, sections and lesson metadata.
- [ ] Learner enrolment and student dashboard.
- [ ] Video lesson playback with private signed media URLs, progress/resume, chapters, notes and bookmarks.
- [ ] Trainer profiles and booking request workflow.
- [ ] Training programs, batches, attendance and assignments.
- [ ] Assessments, completion rules and verifiable certificates.

## P2 — Commercial SaaS readiness
- [ ] Feature definitions, plans, tenant entitlements and usage metering.
- [ ] Usage limits enforced server-side.
- [ ] Billing-provider adapter design and billing audit events.
- [ ] Payment gateway integration only as a separately approved milestone; no payment processing is included now.

## Verification status
No dependency installation, frontend build, backend test run, deployment test, or browser visual QA was performed as part of the documentation-only architecture change. Run those checks in CI before merging and before any production deployment.
