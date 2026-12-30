# Product Scope — Engineering Cloud

## Product positioning

Engineering Cloud is an independent, multi-tenant **Engineering SaaS + Growth-as-a-Service (GaaS)** platform. It connects engineering software, professional learning, expert services and business-growth workflows for engineers, students, trainers, institutes, consultancies and enterprises.

GaaS means Growth-as-a-Service: configurable digital infrastructure, AI-enabled workflows, automation, customer and service operations, and measurable business-growth capabilities.

## Product ecosystems

1. **Engineering Software:** calculators, engineering workbench, projects, calculations, files, reports, review and approvals.
2. **Education & Learning:** tutorials, courses, video lessons, student dashboard, trainers, training programs, assessments and certificates.
3. **Professional Services:** expert profiles, client service requests, proposals, quotations, consultant assignments, deliverables and client reviews.
4. **Growth-as-a-Service:** CRM, leads, opportunities, service packages, campaign tracking, workflow automation, AI assistance and growth analytics.
5. **SaaS Platform Core:** identity, tenants, workspaces, organization/team management, roles, permissions, entitlements, usage, notifications, audit, support and platform administration.

## Customer and workspace types

- Personal engineer/student workspace.
- Trainer workspace.
- Institute/college workspace.
- Engineering consultancy workspace.
- Contractor/project delivery workspace.
- Enterprise workspace with multiple departments and teams.

One platform user can belong to multiple workspaces and hold different roles in each. Workspace type configures available capabilities; it must not replace granular authorization.

## Current MVP scope

Included today:
- Next.js frontend and FastAPI backend.
- Three calculator tools: linear interpolation, concrete volume estimation and a basic simply supported beam under full-span UDL.
- Engineering library upload/list/download.
- Calculation history and API health/tool catalogue.
- SQLite persistence for the MVP.

## Not implemented yet

- Real authentication and account recovery.
- Multi-tenant isolation, memberships, roles and permissions.
- Production PostgreSQL migrations and private object storage.
- Engineering projects, approval workflows and validated advanced solvers.
- Tutorials, courses, video playback, enrolment and learning progress.
- Trainer bookings, institute batches, assessments and certificates.
- Professional service marketplace and delivery workflows.
- CRM, campaigns, automation and GaaS reporting.
- Subscription billing, payment processing and enterprise SSO.

These are roadmap capabilities, not currently available features.

## Release principles

- Build as a modular monolith before considering microservices.
- Preserve current routes and calculator behavior while refactoring.
- Deliver complete vertical slices: UI, API, data model, permissions, tests and operations.
- Treat engineering outputs as calculation assistance until validated for their declared professional scope.
- Use tenant isolation for all customer-owned data and media.
- Prepare entitlements and usage metering before activating billing.
- Do not enable payment collection until separately implemented, reviewed and approved.
- Do not market roadmap modules as operational services.

## Product visual direction

Use an original visual identity: deep navy engineering workspace, warm white surfaces, restrained cyan/teal accents, precise grid, clear data hierarchy and engineering diagram motifs. Do not copy SkyCiv branding, text, assets or proprietary interface details.
