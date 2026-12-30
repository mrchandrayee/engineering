# Engineering Cloud — Microservices & Enterprise Infrastructure Blueprint

## 1. Architecture decision

The long-term target is a **domain-oriented microservices platform**, not a single deployable backend. Services are independently buildable, deployable, observable and scalable, with independent ownership of business data.

The platform will be designed for this target from the beginning, while services are activated incrementally. Do not create dozens of empty services or deploy infrastructure that has no workload. The initial deployment may run a small number of independently deployed services on a shared Kubernetes cluster; this is still a microservices deployment if each service has its own process, container, release lifecycle, API contract and data ownership.

Service boundaries must follow business capabilities and bounded contexts, not arbitrary technical folders. See AWS guidance on domain-oriented service boundaries and Azure's microservices architecture guidance:
- https://docs.aws.amazon.com/wellarchitected/latest/framework/rel03-bp02.html
- https://learn.microsoft.com/en-us/azure/architecture/microservices/

## 2. High-level target topology

```text
Users / Browser / Mobile / External Partners
                    |
          DNS + CDN + WAF + DDoS
                    |
             Edge / Load Balancer
                    |
             API Gateway / BFF
          (authn, routing, quotas)
                    |
       Kubernetes Ingress / Gateway API
                    |
    +---------------+-------------------------------+
    |               |               |               |
 Identity        Tenant &       Engineering       Learning
 Service         Access         Services          Services
    |               |               |               |
 Identity DB     Tenant DB      Engineering DB    Learning DB
    |               |               |               |
    +---------------+---------------+---------------+
                    |
           Event Bus / Message Broker
          (domain events, async work)
                    |
       +------------+-------------+-----------------+
       |            |             |                 |
   Notifications  Media       Analytics         Automation
     Service     Workers       Pipeline          Workers
       |            |             |                 |
   Notify DB   Object Store   Analytics Store   Workflow DB

 Shared platform capabilities:
 Observability | Secrets/KMS | Container Registry | CI/CD/GitOps
 Policy/Security | Backups/DR | Service Discovery | Feature Flags
```

The diagram is logical. Each service owns its datastore; the event bus is not a shared database.

## 3. Service catalogue and boundaries

### Platform and identity
1. **Identity Service** — accounts, credentials, sessions, email verification, MFA and account recovery.
2. **Tenant Service** — tenant/workspace lifecycle, tenant type, domains, settings and provisioning.
3. **Access & Policy Service** — memberships, roles, permissions, invitations and policy decisions. Keep authorization checks enforceable locally with signed claims/policy cache; do not make every request synchronously dependent on a central permissions API.
4. **Organization Service** — departments, teams, locations and organization hierarchy.
5. **Audit Service** — security and business audit events, retention and export.

### Engineering product
6. **Engineering Catalogue Service** — tool metadata, versions, availability and feature requirements.
7. **Calculation Execution Service** — calculation jobs and result orchestration; calculation engines may be separate worker services by solver family when resource needs justify it.
8. **Structural Analysis Service** — future structural analysis workflows and solver orchestration.
9. **Engineering Project Service** — projects, members, tasks, milestones and project lifecycle.
10. **Engineering Document Service** — resource metadata, permissions, versions and object-storage references.
11. **Report Service** — report generation, snapshots, exports and asynchronous rendering.
12. **Review & Approval Service** — technical review, comments, approvals and sign-off workflow.

### Education and learning
13. **Tutorial Service** — article/tutorial authoring, publication and categories.
14. **Course Service** — course catalogue, curriculum and publishing.
15. **Learning Progress Service** — enrolment, lesson progress, bookmarks and notes.
16. **Media Service** — upload orchestration, transcoding jobs, thumbnails, captions and signed playback access.
17. **Trainer Service** — trainer profiles, expertise and availability.
18. **Booking Service** — coaching/session requests, scheduling, cancellations and attendance.
19. **Training Program Service** — programs, cohorts, batches and roster.
20. **Assessment Service** — quizzes, assignments, grading and feedback.
21. **Certificate Service** — eligibility, issuance, revocation and public verification.

### Professional services and growth
22. **Client & CRM Service** — contacts, client organizations, leads and opportunities.
23. **Professional Services Service** — service requests, proposals, quotations, engagements, assignments and deliverables.
24. **Campaign & Growth Service** — campaign metadata, attribution and growth reporting.
25. **Workflow Automation Service** — workflow definitions, versions, triggers, execution state and retries.
26. **AI Orchestration Service** — AI task routing, retrieval orchestration, model/provider adapters, safety policy and usage tracking. Domain services remain the source of truth; AI does not autonomously approve engineering designs.
27. **Integration Service** — external connectors, webhooks, API keys and synchronization jobs.

### Commercial and platform operations
28. **Entitlement Service** — plans, features, limits and effective access.
29. **Usage Metering Service** — usage events, aggregation and quota calculation.
30. **Billing Service** — future subscription, invoice, tax and payment-provider integration; do not activate payment processing yet.
31. **Notification Service** — email, in-app and push delivery, preferences and templates.
32. **Support Service** — tickets, service requests, status and support workflow.
33. **Analytics Service** — product/business reporting and tenant-scoped analytics.

This is the domain catalogue, not a requirement to create 33 deployables on day one. Some adjacent contexts can initially share a deployment while retaining strict internal contracts and data ownership; split them when scale, security, team ownership or release cadence requires it.

## 4. Infrastructure building blocks

| Layer | Capability | Candidate technology (choose one per role) |
|---|---|---|
| DNS / Edge | DNS, CDN, WAF, DDoS, TLS | Cloudflare |
| API entry | Gateway, routing, quotas, auth integration | Kong, Envoy Gateway or cloud API Gateway |
| Compute | Container orchestration | Kubernetes; AWS EKS as a managed option |
| Containers | Reproducible service images | Docker / OCI |
| Registry | Image storage and scanning | ECR or another OCI registry |
| Service networking | Internal routing and discovery | Kubernetes Services + Gateway API |
| Service mesh | mTLS, traffic policy, retries/telemetry | Istio or Linkerd only when complexity justifies it |
| Primary data | Transactional persistence | PostgreSQL, service-owned databases |
| Cache | Sessions/cache/rate-limit state | Redis |
| Messaging | Durable async events and queues | Kafka/Redpanda for event streams; RabbitMQ/NATS for task messaging |
| Object storage | Documents, videos, exports | S3-compatible private object storage |
| Search | Full-text search | OpenSearch when required |
| Vector retrieval | Semantic search/RAG | Add only for validated AI use cases |
| Secrets | Secrets, certificates and keys | Cloud Secrets Manager + KMS; Vault where justified |
| Observability | Metrics, logs, traces | OpenTelemetry + Prometheus + Grafana + Loki/Tempo |
| CI | Test, scan, build, publish | GitHub Actions |
| CD/GitOps | Declarative deployment and drift control | Argo CD or Flux |
| Autoscaling | Pod/workload scaling | HPA; KEDA for queue/event-driven workers |
| Policy | Admission and deployment policy | Kubernetes RBAC + OPA/Gatekeeper or Kyverno |
| Backup/DR | Database/object backups and recovery | Managed DB backups + object versioning + tested restore |

These are candidate components, not a mandate to operate every technology immediately. Avoid running multiple overlapping gateways, brokers, service meshes or databases without a specific need.

## 5. Repository structure for independently deployable services

```text
engineering/
├── apps/
│   ├── web/                         # Next.js public site + workspace UI
│   ├── admin-web/                   # optional platform admin UI when needed
│   └── api-gateway/                 # gateway/BFF configuration or code
│
├── services/
│   ├── identity-service/
│   ├── tenant-service/
│   ├── access-service/
│   ├── organization-service/
│   ├── engineering-catalogue-service/
│   ├── calculation-service/
│   ├── project-service/
│   ├── document-service/
│   ├── learning-service/
│   ├── media-service/
│   ├── trainer-service/
│   ├── booking-service/
│   ├── assessment-service/
│   ├── certificate-service/
│   ├── crm-service/
│   ├── professional-services/
│   ├── workflow-service/
│   ├── ai-orchestrator/
│   ├── entitlement-service/
│   ├── usage-service/
│   ├── billing-service/
│   ├── notification-service/
│   ├── audit-service/
│   └── analytics-service/
│
├── workers/
│   ├── calculation-workers/
│   ├── media-workers/
│   ├── report-workers/
│   └── integration-workers/
│
├── contracts/
│   ├── openapi/
│   ├── asyncapi/
│   ├── events/
│   └── schemas/
│
├── platform/
│   ├── docker/
│   ├── kubernetes/
│   │   ├── base/
│   │   └── overlays/{local,dev,staging,production}/
│   ├── helm/
│   ├── terraform/
│   ├── argocd/
│   ├── policies/
│   ├── observability/
│   └── secrets-examples/
│
├── packages/
│   ├── api-client/                  # generated clients only
│   ├── design-system/
│   └── telemetry/
│
├── tests/
│   ├── contract/
│   ├── integration/
│   ├── end-to-end/
│   ├── performance/
│   └── security/
│
└── docs/
    ├── COMPLETE_PRODUCT_BLUEPRINT.md
    ├── MICROSERVICES_PLATFORM_ARCHITECTURE.md
    ├── SERVICE_CATALOGUE.md
    ├── DATA_OWNERSHIP.md
    ├── EVENT_CATALOGUE.md
    ├── API_STANDARDS.md
    ├── SECURITY_MODEL.md
    ├── DISASTER_RECOVERY.md
    └── adr/                         # architecture decision records
```

Only create a service folder when its first implementation slice is ready. The catalogue and contracts describe future services; they are not fake implementations.

## 6. Service engineering contract

Every service must own:
- A clear bounded context and named business owner.
- Its source code, container image, deployment configuration and health endpoints.
- Its database/schema and migrations; no other service writes directly to its tables.
- Versioned OpenAPI endpoints and, when needed, AsyncAPI event contracts.
- Authentication and authorization enforcement at its boundary.
- Tenant context and tenant data isolation.
- Unit, integration, contract and security tests.
- Structured logs, metrics, traces and service-level objectives.
- Runbook, backup/restore policy and deployment rollback plan.

Avoid shared ORM models and cross-service database joins. Use APIs or published events to exchange business facts. Shared packages should be limited to technical plumbing and generated contracts, not shared domain entities.

## 7. Communication patterns

### Synchronous
Use HTTP/JSON for user-facing request/response flows and low-latency service queries. Use gRPC only for measured internal workloads that benefit from it. Put a gateway/BFF in front of internal services; browsers must not call private service endpoints directly.

Set timeouts, bounded retries, circuit breakers and request IDs. Retries must be safe and idempotent. Do not make a long chain of synchronous calls for one screen if a read model or aggregation endpoint is more reliable.

### Asynchronous
Use a broker for events and background work. Example events:
- identity.user_registered.v1
- tenant.workspace_created.v1
- organization.member_invited.v1
- engineering.calculation_completed.v1
- engineering.project_created.v1
- learning.course_published.v1
- learning.enrolment_created.v1
- learning.lesson_completed.v1
- media.asset_ready.v1
- booking.session_requested.v1
- assessment.submission_graded.v1
- certificate.issued.v1
- crm.lead_created.v1
- growth.workflow_execution_completed.v1
- usage.meter_recorded.v1

Use an outbox pattern for reliable event publication, consumer idempotency, dead-letter queues, schema versioning and replay policy. Use sagas/process managers for multi-service workflows such as enrolment plus entitlement checks; do not pretend distributed transactions are atomic.

## 8. Data architecture and multi-tenancy

- Each service owns its data store and migration lifecycle.
- PostgreSQL is the default transactional database initially; use separate databases or isolated schemas/credentials per service, not one shared application schema.
- Start with shared PostgreSQL infrastructure if cost/operations require it, but enforce database-level ownership and credentials per service. A service must not query another service's tables.
- Tenant-owned rows include tenant identity and enforce isolation in service queries and, where appropriate, PostgreSQL row-level security.
- High-compliance or high-volume tenants may later receive dedicated database/storage deployments.
- Use Redis for ephemeral cache/coordination, not as the source of truth.
- Use object storage for large documents/video and keep metadata/ACLs in the owning service.
- Analytics reads from event streams/CDC or approved exports; do not overload transactional databases with heavy cross-domain reports.

## 9. Security, reliability and operations

- OIDC/OAuth 2.1-compatible identity, short-lived access tokens, refresh/session rotation, MFA options and secure browser cookies.
- Service-to-service identity and least-privilege workload permissions.
- TLS at edge and internal mTLS when service-mesh/security posture requires it.
- Secrets in managed secret stores; never in Git, images or logs.
- Tenant-aware authorization for APIs, events, object storage, search indexes, caches and background jobs.
- Rate limiting, quotas, input validation, file scanning and abuse controls.
- Distributed tracing with trace propagation across HTTP and messages.
- SLOs, alerts, error budgets, on-call runbooks and incident response.
- Tested backup restore, RPO/RTO targets, multi-zone production deployment and documented disaster recovery.
- Dependency/image scanning, SBOM, signed artifacts and deployment policy checks.
- Load, soak, failover and tenant-isolation tests before enterprise release.

## 10. Environments and deployment strategy

- Local: Docker Compose or local Kubernetes (kind/k3d); fake/test dependencies where possible.
- Development: shared non-production Kubernetes namespace/cluster and isolated test data.
- Staging: production-like configuration, integration tests and migration rehearsal.
- Production: managed Kubernetes across multiple availability zones, private networking, managed databases and object storage, controlled ingress, backups and observability.

Separate accounts/projects and secrets for dev, staging and production. Use Terraform for infrastructure and GitOps for application deployment. Build immutable images once and promote the same digest through environments.

## 11. Incremental activation plan

### Foundation (before feature expansion)
- Repository and service templates.
- Docker/OCI build standard, health/readiness probes.
- API gateway and internal service naming.
- CI pipelines, image registry, dependency/security scans.
- Kubernetes manifests/Helm and GitOps baseline.
- PostgreSQL service ownership and migration pattern.
- Centralized logs/metrics/traces.
- Secrets and configuration strategy.
- Contract tests, integration test harness and architecture decision records.

### First live services
1. Identity Service.
2. Tenant Service.
3. Access/Policy Service.
4. Engineering Catalogue Service.
5. Calculation Service (preserve and wrap the three existing calculator implementations).
6. Document/Library Service.

### Subsequent services
7. Project Service and Report Workers.
8. Course/Tutorial and Learning Progress Services.
9. Media Service and media workers.
10. Trainer, Booking and Training Program Services.
11. Assessment and Certificate Services.
12. CRM and Professional Services.
13. Workflow Automation and AI Orchestration.
14. Entitlement and Usage services.
15. Billing (only after approval), analytics and enterprise integrations.

Each new service is activated only when its user journey, data model, API/event contracts, authorization, tests, observability and deployment are ready.

## 12A. Runtime foundation implemented

The branch `chore/microservices-runtime-foundation` adds the first runnable service slice:
- `services/engineering-catalogue-service` — catalogue read endpoints.
- `services/calculation-service` — the three existing MVP calculation algorithms exposed independently, retaining their stated assumptions.
- `services/document-service` — isolated file upload/download bootstrap using a local persistent volume for development only.
- `services/shared/engineering_service` — technical health and request-ID middleware only; no shared domain entities.
- `platform/docker-compose.yml` — local service runtime.
- `platform/kubernetes/base` — namespace, deployments, services, probes and a document PVC.
- `.github/workflows/services-ci.yml` — per-service Python compilation and container build.

These services are not yet connected to the legacy frontend or public gateway. The document bootstrap has no durable metadata database, authentication, tenant authorization, malware scanning or private object storage. Kubernetes manifests are templates and have not been applied to a cluster. See [Implementation Status](IMPLEMENTATION_STATUS.md).

## 12. Migration from current MVP

- Preserve the existing Next.js URLs and API response behavior through an API gateway/BFF compatibility layer.
- Wrap current calculator functions in the Calculation Service; add versioned input/output schemas and benchmark tests before changing formulas.
- Move library metadata and upload/download behind the Document Service; migrate files to private object storage and authorize access.
- Move calculation history into the owning Calculation Service and add tenant/user ownership after identity is available.
- Do not perform a big-bang rewrite. Use strangler routing: migrate one capability at a time and retire legacy handlers only after contract and regression tests pass.
- Keep the current SQLite database for local demo only; migrate data deliberately to PostgreSQL with reviewed migrations.

## 13. Architecture decision records required

Create an ADR before locking:
1. Cloud provider and account/region strategy.
2. Kubernetes distribution and cluster topology.
3. API gateway and external identity provider.
4. Message broker choice and event delivery guarantees.
5. PostgreSQL topology and per-service database strategy.
6. Object storage and video delivery strategy.
7. Observability stack and retention/cost model.
8. Secrets, encryption and key rotation.
9. Tenant isolation tiers and enterprise dedicated deployments.
10. RPO/RTO, availability targets and disaster recovery.

## 14. Non-goals and anti-patterns

- Do not create one microservice per CRUD table or UI page.
- Do not share one writable database schema among all services.
- Do not use Kafka for simple synchronous CRUD or adopt multiple brokers without need.
- Do not install a service mesh on day one unless mTLS/traffic policy justifies its operational cost.
- Do not introduce CQRS/event sourcing everywhere; use only where read/write scale or audit requirements justify it.
- Do not make all services depend on a central auth/policy call for every request.
- Do not expose internal service URLs to the browser.
- Do not claim high availability or enterprise readiness without tested failover, recovery and operational ownership.
