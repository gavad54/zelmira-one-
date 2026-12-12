# VAYRO Owner Dashboard — Engineering Scope

## Current product boundary
VAYRO is the only independently operated product in this repository. Its owner registry contains one platform record: `VAYRO`. DANA is an internal AI/orchestration capability within VAYRO and is not a separate product, license family, tenant, database, or deployment.

Historical product records and license relationships are preserved in the database for audit and recovery. They are excluded from the active VAYRO catalog view and are not deleted or rewritten by catalog initialization. Any future archival migration requires a separately reviewed, backed-up, owner-approved data change.

## Delivered in this slice
- Owner-only dashboard at `/owner`, guarded by a verified, active OWNER session.
- A single VAYRO platform catalog identity.
- DANA identified as an internal VAYRO capability, not a separately licensed product.
- Explicit, idempotent catalog initialization. Existing VAYRO status, description and URL are not overwritten.
- Owner-only catalog read, status/destination update, and audit event in the same transaction.
- Aggregate counts for tenants and licenses.
- HTTPS-only platform destination; ACTIVE catalog status requires a destination.
- No browser database access, no client role, no product database merging, and no automatic activation.
- Focused tests for the VAYRO-only catalog identity and configuration validation.

## Meaning of status
PLANNED, ACTIVE, MAINTENANCE and RETIRED describe the central VAYRO catalog only. ACTIVE does not assert that VAYRO is deployed, healthy, commercially enabled, security-approved or ready for customers. Production release remains governed by independent release gates.

## Deliberately not included
Production health probes, customer billing, payment processing, tenant entitlements, support impersonation, analytics pipelines, or autonomous AI execution. Those require separate authorization tests, operational evidence and release approval.

## Safe rollout
1. Review the code and CI result on the draft PR.
2. Reconcile and independently back up the VAYRO database before any schema or data migration. This slice adds no schema migration and performs no data deletion.
3. After database baseline and owner account readiness, the owner may explicitly initialize the VAYRO catalog.
4. Configure the VAYRO HTTPS destination only after the independent platform endpoint is verified.
5. Keep customer onboarding and public release disabled until all release gates pass.
