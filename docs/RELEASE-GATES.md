# VAYRO Release Gates — Current Evidence

**Last reviewed:** 2026-12-12  
**Release decision:** `ENGINEERING IN PROGRESS — NOT OPERATIONAL — NOT COMMERCIALIZED — DEPLOYMENT BLOCKED`

این سند مرجع جاری وضعیت انتشار است. گزارش جزئی ممیزی در [VAYRO Historical Requirements and Delivery Audit](audits/VAYRO-HISTORICAL-REQUIREMENTS-AND-DELIVERY-AUDIT-2026-12-12.md) قرار دارد. نسخه کامل و تاریخی سند قبلی نیز برای ردیابی سوابق در [Archived Release Gates Snapshot](audits/ARCHIVED-RELEASE-GATES-MAIN-SNAPSHOT-2026-12-12.md) حفظ شده است؛ تاریخ‌ها و وضعیت‌های آن مرجع جاری نیستند.

## 1. Product and ownership boundary

- تنها محصول فعال این مخزن: VAYRO.
- مالکیت، DB، identity/session، secrets، hosting، storage، admin access و منطق حیاتی باید مستقل باشند.
- داده‌ها و کدهای تاریخی خارج از محدوده بدون مجوز حذف یا بازنویسی نمی‌شوند.
- هیچ محصول دیگری در کاتالوگ فعال VAYRO قرار نمی‌گیرد.

## 2. Exact repository evidence

| PR | State at 2026-12-12 | Exact evidence |
|---|---|---|
| #78 | OPEN / DRAFT; not merged | Head `7912540e72b2297303c080b7db80b2fe47d5796c`. VAYRO CI run `48934099069`: all 36 steps succeeded, including dependency audit, unit tests, isolated PostgreSQL migration/RLS/role/tenant-isolation checks, lint, typecheck, production build, Docker build and PostgreSQL/HTTP integration tests. CodeQL `48934099040` and lockfile validation `48934099013` also succeeded. |
| #86 | OPEN / DRAFT | Owner decision record only; not implementation. |
| #87 | OPEN / DRAFT; not merged | Head `1d052475a103b470e134470281fa17895624070f`. VAYRO CI `48941069994`, CodeQL `48941070090`, and lockfile validation `48941070085` all succeeded on this exact head. All CI validation stages completed, including dependency audit, unit tests, isolated PostgreSQL migration/RLS/role/tenant checks, lint, typecheck, production build, Docker build and PostgreSQL/HTTP integration. |
| #89 | OPEN / DRAFT; not merged | Head `8e15da670ed60e60419f3d077e093d7d3365af8d`. No workflow run was returned for this exact head at the time of this review; do not claim CI validation. |
| #90 | OPEN / DRAFT; not merged | Latest branch head `4d66fc81710129abd8c2900a9b4a1bbd00745e10` contains documentation-only commits after the code-bearing head `d4b7909cd3c9b182420e98188679e765a3e34fcc`. VAYRO CI `48938249039`, CodeQL `48938249023`, and lockfile validation `48938249026` succeeded on that code-bearing head; the application source files were unchanged by the later documentation-only commits. All CI validation stages completed, including dependency audit, unit tests, isolated PostgreSQL migration/RLS/role/tenant checks, lint, typecheck, production build, Docker build and PostgreSQL/HTTP integration. |
| #91 | OPEN / DRAFT; not merged | Head `ef560aee00135041b35cccc7541c936afb32cffd`. VAYRO CI `48941082996`, CodeQL `48941082983`, and lockfile validation `48941083004` all succeeded on this exact head. All CI validation stages completed, including dependency audit, unit tests, isolated PostgreSQL migration/RLS/role/tenant checks, lint, typecheck, production build, Docker build and PostgreSQL/HTTP integration. |

The #78, #87, #90 and #91 results are full green CI runs on their respective exact PR heads and isolated CI environments. The dependency-audit failures previously recorded for #87 and #91 were cleared after the patched dependency manifest and lockfile were applied to those branches. These results do not prove production infrastructure readiness or authorize merge.

CI on a disposable PostgreSQL instance proves only the tested commit and isolated environment. It does not prove live database readiness, production deployment, or release acceptance.

## 3. Live infrastructure status — 2026-12-12

### Supabase

- Project: `VAYRO-CORE`
- Ref: `wdqhdnhpgxhmmfeyxwxr`
- Region: `eu-central-1`
- PostgreSQL: 17.11
- Live status: `INACTIVE`

Database tables, migrations, RLS, roles and grants could not be re-audited while the project was inactive. Historical snapshots reported schema drift, no migration baseline and no RLS policies; these must not be presented as a fresh live query. Do not restore or mutate the project without owner approval.

### Railway

- Visible projects: `ARIA Web`, `LEADORA`.
- No independent VAYRO project exists in the visible project list.
- A legacy VAYRO service is located inside LEADORA, branch `security/mfa-session-endpoint-gates`, commit `47792d4a891795d60a4b65c11c4a4ffb8cab2f74`.
- That service is `OFFLINE`; its `latestDeployment` field is `FAILED`. Deployment history also contains a `REMOVED` deployment. No environment variables, domains or volume mount are configured for the VAYRO service.

This is not independent hosting and is not an active VAYRO deployment. Do not reuse or alter another product's resources.

## 4. Mandatory release gates

- [ ] Dedicated VAYRO production/staging hosting, domain/TLS, monitoring and rollback.
- [ ] VAYRO-CORE restored or replaced through an approved path; current live schema inspected read-only.
- [ ] Full Prisma/schema/migration-ledger/catalog reconciliation.
- [ ] Independent encrypted backup, checksum verification and successful isolated restore with measured RPO/RTO.
- [ ] Least-privilege runtime identities, grants, RLS/FORCE RLS and negative cross-tenant read/write/export tests.
- [ ] Authentication, MFA, recovery, session revocation and endpoint-by-endpoint authorization review.
- [ ] Dependency audit, CodeQL, unit, integration, lint, typecheck, production build and Docker build all pass on the exact candidate SHA.
- [ ] Protected email/storage configuration and end-to-end delivery/recovery tests.
- [ ] Customer onboarding, pricing, subscription, licensing, invoice, payment sandbox, signed webhooks, idempotency, refunds and reconciliation.
- [ ] Auditable revenue/cost ledger and verified customer delivery workflow.
- [ ] Android project builds; installable artifact, release signing and real-device acceptance are proven if Android is part of the release.
- [ ] Owner UAT, monitoring, incident response, backup/restore rehearsal and rollback test.
- [ ] Deployed commit exactly matches the approved release commit.
- [ ] Explicit owner approval for merge, production migration, deployment and public release.

## 5. Backup and restore

Backup and restore workflows exist in the repository, but no real independent encrypted backup and successful restore proof are available. A prior scheduled backup run stopped at protected-configuration validation before dump/encryption/upload. Do not describe the backup system as operational until an artifact and isolated restore are independently verified.

## 6. Commercial readiness

Real payment provider, webhook/replay protection, invoice/refund, reconciliation, tax treatment, subscription renewal, customer onboarding and collected revenue are not production-proven. No customer-facing payment or production data collection may be enabled.

## 7. Autonomous operations

Worker/Scheduler code and isolated recovery/lease tests exist. A continuously running, independently hosted VAYRO worker with heartbeat, retry/dead-letter, idempotency, evidence store and restart acceptance is not proven. A chat session or CI workflow is not a persistent autonomous service.

## 8. Current decision

**NOT RELEASED — NOT COMMERCIALIZED — DEPLOYMENT BLOCKED.**

No production migration, database mutation, secret change, paid service purchase, merge, deployment or public release is authorized by this document. Such actions require explicit owner approval after the relevant gates have evidence.
