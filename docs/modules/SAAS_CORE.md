# SaaS Core Module

## Scope
Identity, tenant/workspace lifecycle, membership, roles, permissions, audit events and feature entitlements.

## Initial entities
- User: platform identity and verified contact details.
- Tenant: isolated workspace with type and lifecycle state.
- Membership: user-to-tenant relationship and status.
- Role / Permission: tenant-scoped capability model.
- MembershipRole: supports multiple roles per member.
- AuditEvent: actor, tenant, action, target, timestamp and safe metadata.
- Feature / Plan / Entitlement: feature access and usage limits, independent of payment collection.

## Authorization invariants
1. Authentication identifies a user; membership authorizes workspace access.
2. Tenant context is derived from a validated membership.
3. Platform super-admin privileges are not implicitly inherited by tenant roles.
4. Deny access by default; test cross-tenant reads and writes.
5. Log role changes, invitations, exports and administrative actions.

## Not in current MVP
Real authentication, tenant provisioning, role enforcement, invitation workflow and entitlement enforcement are future implementation work.
