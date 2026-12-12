# VAYRO Release Gates — Current Evidence

**Last reviewed:** 2026-12-12  
**Release decision:** `ENGINEERING IN PROGRESS — NOT OPERATIONAL — NOT COMMERCIALIZED — DEPLOYMENT BLOCKED`

این سند مرجع جاری وضعیت انتشار است. گزارش جزئی ممیزی در [VAYRO Historical Requirements and Delivery Audit](audits/VAYRO-HISTORICAL-REQUIREMENTS-AND-DELIVERY-AUDIT-2026-12-12.md) قرار دارد.

## 1. Product and ownership boundary

- تنها محصول فعال این مخزن: VAYRO.
- مالکیت، DB، identity/session، secrets، hosting، storage، admin access و منطق حیاتی باید مستقل باشند.
- داده‌ها و کدهای تاریخی خارج از محدوده بدون مجوز حذف یا بازنویسی نمی‌شوند.
- هیچ محصول دیگری در کاتالوگ فعال VAYRO قرار نمی‌گیرد.

## 2. Exact repository evidence

| PR | State | Evidence |
|---|---|---|
| #2 | MERGED | Rebrand historical PR merged; old notes calling it open are stale. |
| #78 | OPEN / DRAFT | Head `7912540e72b2297303c080b7db80b2fe47d5796c`; CI run `48934099069` passed all primary steps. Not merged. |
| #86 | OPEN / DRAFT | Owner decision record only; not implementation. |
| #87 | OPEN / DRAFT | Head `bcd9a3926357426d0c669e3d8a31885f9263f1c8`; CI failed dependency audit: 1 High and 1 Critical. |
| #89 | OPEN / DRAFT | Head `8e15da670ed60e60419f3d077e093d7d3365af8d`; no exact-head CI evidence. |
| #90 | OPEN / DRAFT | Head tested: `db14b85e150e20a1afc82614ef6399ece4ad9e0d`; CI run `48936873400` passed all 36 steps, CodeQL `48936873485` passed, lockfile validation `48936873397` passed. Local focused tests 10/10 pass. PR remains unmerged; isolated CI does not prove production readiness. |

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
- That service has no visible environment variables, domains or volume mount; latest deployment is `REMOVED`.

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
