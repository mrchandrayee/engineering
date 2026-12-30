# Engineering Cloud — Complete Product & Business Blueprint

## 1. Vision and positioning

Engineering Cloud is an independent, multi-tenant Engineering SaaS and Growth-as-a-Service (GaaS) platform. It brings engineering software, technical education, professional expertise, project delivery and business-growth operations into one connected ecosystem.

GaaS here means **Growth-as-a-Service**: reusable digital infrastructure, AI-enabled workflows, automation, customer acquisition and operational enablement delivered as configurable services and subscription capabilities. It is not a separate engineering solver.

The platform must serve:
- Individual engineers and students.
- Trainers, instructors and independent consultants.
- Engineering training institutes and colleges.
- Engineering consultancies and contractors.
- Small and medium engineering businesses.
- Enterprise engineering organizations with multiple teams and locations.
- Platform operators and approved service partners.

## 2. Product ecosystem map

### A. Engineering Cloud — Engineering Software
1. Engineering tool catalogue and calculator runtime.
2. Structural analysis and design workbench (incremental, validated tool families).
3. Civil, structural, geotechnical, quantity and construction utilities.
4. Engineering projects, project members, tasks and milestones.
5. Calculation history, revisions, assumptions and reproducible reports.
6. Drawings, files, technical library and document versioning.
7. Review, approval, comments and engineering sign-off workflows.
8. Organization templates, standards configuration and reusable project templates.
9. Future integrations and API access.

Advanced solvers, CAD/3D and code-check modules are separate engineering products with their own technical validation and release gates. Do not represent them as available until implemented and benchmarked.

### B. Engineering Cloud Learn — Education
1. Tutorials and technical knowledge base.
2. Course catalogue, course sections and curriculum.
3. Video lessons, chapters, captions and learning resources.
4. Student dashboard, enrolment and progress tracking.
5. Trainer/instructor profiles, expertise and availability.
6. One-to-one coaching and session booking requests.
7. Training programs, cohorts, batches and attendance.
8. Quizzes, assignments, assessments and feedback.
9. Certificates and credential verification.
10. Institute learning administration and cohort analytics.

### C. Engineering Cloud Pro — Professional Network & Services
1. Professional profiles, skills and portfolios.
2. Expert/consultant directory with verified specializations.
3. Client organizations and service requests.
4. Project briefs, proposal submissions and scope clarification.
5. Consultant/team assignment and project collaboration.
6. Deliverables, review cycles, acceptance and handover.
7. Ratings, feedback and dispute/support workflow.
8. Partner onboarding and service-provider verification.

This domain supports professional service workflows; it does not imply that the platform itself guarantees engineering outcomes or professional licensure.

### D. Engineering Cloud Growth — GaaS
1. Business onboarding and digital maturity assessment.
2. Customer/lead capture and pipeline tracking.
3. CRM contacts, organizations, opportunities and activities.
4. Proposal, quotation and service-package catalogue.
5. Campaign and channel tracking with consent-aware analytics.
6. Workflow automation and approval rules.
7. AI-assisted knowledge search, document extraction and task assistance.
8. Business dashboards, conversion and service-delivery metrics.
9. Customer portal and recurring service workspaces.
10. Integration hub for approved email, calendar, CRM, analytics and business systems.

GaaS features must be opt-in, permissioned and tenant-isolated. AI outputs need source traceability, user review and clear boundaries; AI must not silently approve engineering designs or make regulated decisions.

### E. SaaS Platform Core
1. Identity, authentication, user profiles and account recovery.
2. Tenant/workspace creation and lifecycle.
3. Organization structure, departments, teams and locations.
4. Memberships, invitations, roles and permissions.
5. Plans, feature entitlements and usage metering.
6. Subscription lifecycle and billing-provider adapter (future activation).
7. Invoices, tax settings and payment records (only when billing is approved).
8. Notifications, email templates and communication preferences.
9. Audit trail, security events and administrative controls.
10. Support tickets, service status and platform announcements.
11. Platform admin, tenant admin and operational analytics.
12. API keys, webhooks and integration settings.

## 3. User and workspace model

A person has one platform identity and may belong to multiple workspaces. Workspace type is a configuration and capability profile, not a hard-coded user identity.

Workspace types:
- Personal: individual engineer/student.
- Trainer: independent instructor or coaching practice.
- Institute: college, academy or training provider.
- Consultancy: engineering consulting organization.
- Contractor: construction/project delivery business.
- Enterprise: multi-team organization with advanced governance.

Platform roles and workspace roles must be separate. A user may be a student in one tenant, trainer in another and engineer/member in a consultancy tenant.

Suggested workspace roles:
- Owner
- Workspace administrator
- Department/team manager
- Engineer/professional
- Instructor/trainer
- Student/learner
- Project manager
- Client/guest
- Content editor
- Finance/billing manager
- Auditor/read-only

Permissions are granular capabilities (e.g. project.read, project.manage, calculation.run, library.upload, course.publish, enrolment.manage, trainer.booking.manage, crm.opportunity.manage, billing.view). Never rely on frontend visibility as authorization.

## 4. Cross-domain company workflows

### Engineering consultancy workflow
Workspace onboarding → organization/team setup → client record → service request → proposal/quotation → project creation → team assignment → engineering calculations/files → review and approval → deliverable/report → client acceptance → archive and analytics.

### Institute learning workflow
Institute onboarding → departments/programs → trainer onboarding → course creation → batch scheduling → student enrolment → lesson delivery → attendance and assignments → assessment → certificate → learner and cohort analytics.

### Individual learning workflow
Account → discover tutorial/course → enrol → watch lesson → save notes/bookmarks → complete assessment → receive certificate → add credential to portfolio.

### Trainer workflow
Trainer profile → verification → publish course/program → configure availability → receive booking/enrolment → deliver sessions → record attendance/progress → feedback → earnings/settlement only after commercial workflows are approved.

### GaaS growth workflow
Business onboarding → goals and maturity assessment → CRM/customer setup → choose service package → configure campaigns/automation → review leads and analytics → optimize activities → monthly service report and renewal decision.

### Enterprise workflow
Tenant provisioning → departments and teams → SSO/identity policy (future milestone) → role and data governance → projects and learning programs → usage/quality dashboards → audit and compliance reporting.

## 5. Domain ownership and boundaries

| Domain | Owns | Must not own |
|---|---|---|
| Identity | User identity, sessions, verification | Tenant business records |
| Tenants | Workspaces, memberships, organization structure | Product-specific business rules |
| Authorization | Roles, permissions, policy evaluation | UI-only access state |
| Engineering | Tools, calculations, projects, reports | Course enrolment state |
| Library | Resource metadata, access policy, storage references | Raw public file exposure |
| Learning | Tutorials, courses, lessons, progress | Engineering calculation records |
| Trainers | Trainer profiles, availability, bookings | General identity credentials |
| Programs | Programs, cohorts, batches, attendance | Payment-provider secrets |
| Professional services | Service requests, proposals, assignments, deliverables | Engineering formula implementation |
| Growth/CRM | Leads, contacts, opportunities, campaigns, automation | Tenant identity and authentication |
| AI/Automation | AI tasks, workflow definitions, execution logs | Unreviewed engineering sign-off |
| Billing/Entitlements | Plans, feature access, usage, invoices | Feature-specific business data |
| Notifications | Delivery preferences and message dispatch | Authorization decisions |
| Audit/Analytics | Immutable events and aggregated metrics | Source-of-truth domain writes |

Domains communicate through typed service interfaces and explicit domain events. Avoid direct cross-module table mutation.

## 6. Data model groups

### Platform identity
User, UserCredential, Session, EmailVerification, PasswordReset, UserProfile, Tenant, TenantDomain, Membership, Invitation, Department, Team, TeamMembership, Role, Permission, RolePermission, MembershipRole.

### Engineering
EngineeringTool, ToolVersion, CalculationRun, CalculationInputSnapshot, CalculationResult, EngineeringProject, ProjectMember, ProjectTask, ProjectMilestone, ProjectFile, Review, Approval, Report, ReportVersion.

### Learning
Tutorial, TutorialCategory, Course, CourseSection, Lesson, MediaAsset, Enrolment, LessonProgress, Bookmark, LearningNote, TrainerProfile, TrainerSpecialization, TrainerAvailability, Booking, TrainingProgram, Batch, BatchMembership, Attendance, Assessment, Question, Submission, Certificate, CertificateVerification.

### Professional services
ClientAccount, ServiceCategory, ServiceRequest, Proposal, ProposalLine, Quotation, ServiceEngagement, ConsultantAssignment, Deliverable, DeliverableReview, ClientFeedback, ProviderVerification.

### Growth-as-a-Service
Lead, Contact, BusinessAccount, Opportunity, Pipeline, PipelineStage, Activity, Campaign, CampaignEvent, ServicePackage, AutomationWorkflow, WorkflowVersion, WorkflowExecution, IntegrationConnection, GrowthReport.

### SaaS operations
Plan, Feature, PlanFeature, Entitlement, UsageEvent, UsageAggregate, Subscription, Invoice, PaymentTransaction, TaxProfile, Notification, NotificationPreference, SupportTicket, AuditEvent, WebhookEndpoint, ApiKey.

Sensitive billing and identity records require restricted access, retention policies and audit logging. Payment entities are future schema/workflow scope and must not be treated as active payment processing.

## 7. Architecture and deployment shape

Use a modular monolith initially:
- Next.js frontend with feature/domain modules and route groups.
- FastAPI backend with domain modules, service layer, repository/query layer and versioned API routers.
- PostgreSQL as production relational source of truth.
- Alembic for reviewed migrations.
- Private object storage for documents and media.
- Redis/background workers when workloads require asynchronous execution.
- Search index/vector retrieval only for actual search/AI use cases.
- Observability: structured logs, metrics, traces, error reporting and audit events.

Do not create microservices for every module at the beginning. Keep module contracts clean so selected workloads can later be extracted without rewriting the product.

## 8. Frontend information architecture

Public website:
- Home, platform overview, solutions, engineering tools, learning, trainers, professional services, GaaS, pricing (informational until billing is active), resources, contact and legal pages.

Authenticated workspace:
- Overview.
- Workspace switcher.
- Engineering: tools, projects, calculations, reports, library.
- Learn: discover, my learning, courses, lessons, programs, certificates.
- People: members, teams, trainers, clients and providers according to permissions.
- Services: requests, proposals, engagements and deliverables.
- Growth: CRM, pipeline, campaigns, automations and reports.
- Admin: workspace settings, roles, integrations, usage and billing settings.

Platform administration:
- Tenant directory and lifecycle.
- User and access administration.
- Content moderation and provider verification.
- Plan/entitlement configuration.
- Platform health, support and audit.
- Global analytics with privacy-aware aggregation.

Navigation must be capability- and permission-aware. Do not show unfinished features as operational products; mark roadmap capabilities clearly.

## 9. Non-functional requirements

- Tenant isolation across API, database queries, files, search, cache, jobs and analytics.
- Explicit ownership and retention for every data class.
- Accessibility, responsive UI and localization readiness.
- Secure-by-default authentication, authorization and session management.
- Idempotent workflows for enrolment, bookings and billing events.
- Versioned engineering calculations and reproducible result snapshots.
- Video delivery through authorized short-lived playback access.
- Backups, disaster recovery and tested restore procedures.
- Observability and supportable incident response.
- Performance budgets and load testing based on expected tenant/user volumes.
- Privacy, consent, export and deletion workflows appropriate to applicable law.

## 10. Delivery roadmap and release gates

### Stage 0 — Product and architecture definition
Confirm user journeys, domain ownership, permissions, data classification, API conventions, deployment environments and non-functional targets.

### Stage 1 — Secure SaaS foundation
Identity, tenants, memberships, roles, authorization, PostgreSQL, Alembic, audit, tenant-aware storage and CI. Preserve current routes and calculator behavior.

### Stage 2 — Engineering workspace
Calculator service boundaries, calculation history ownership, projects, secure library, report snapshots and review workflow.

### Stage 3 — Learning product
Tutorial publishing, course catalogue, curriculum, video lesson access, enrolment, student dashboard and progress.

### Stage 4 — Trainer and institute operations
Trainer profiles, booking requests, training programs, batches, attendance, assignments, assessments and certificates.

### Stage 5 — Professional services
Client accounts, service requests, proposals, quotations, consultant assignments, deliverables and client review.

### Stage 6 — Growth-as-a-Service
CRM, pipelines, service packages, campaign tracking, workflow automation, AI-assisted operations and growth reporting.

### Stage 7 — Commercial and enterprise
Entitlements, usage metering, billing integration after approval, SSO, advanced audit, enterprise policies, API/webhooks and partner integrations.

Each stage must pass security, automated tests, migration review, performance checks and user acceptance before being represented as production-ready.

## 11. Product truth and release discipline

- A route or mock screen is not a delivered feature.
- A database table without workflows, authorization and tests is not a completed module.
- A calculator is not a certified engineering design tool unless validated for the declared codes and scope.
- A video lesson page is not a secure video platform without playback authorization and media delivery.
- A pricing page is not a billing system.
- An AI assistant must not make unsupervised safety-critical engineering decisions.
- Roadmap modules must be visibly distinguished from available features.
