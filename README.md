# Independent Product Engineering Archive

**Repository status:** Historical engineering source; not a target application.
**Architecture baseline:** Eleven independent applications. There is no VAYRO mother app and no DANA product or mandatory command center.

This repository (`gavad54/zelmira-one-`) is retained temporarily to preserve source history and support a controlled, reversible audit/extraction of reusable code. Its name, code, historical infrastructure and past product-family documents must not be interpreted as approval to operate or restore VAYRO as a product. No repository, data, service, volume, secret or historical artifact is deleted by this documentation change.

## Target independent applications

| Product | Domain |
|---|---|
| ARVAND | International trade, import/export and logistics |
| CHARSU | Marketplace and commerce network |
| GANJINEH | Digital stores and e-commerce |
| NEGAH | Creative studio and content production |
| SEPEHR | Cloud and digital infrastructure |
| NAMA | Website and landing-page builder |
| PAYAM | Marketing, CRM and customer growth |
| LEADORA | Distribution, sales, inventory and commercial operations |
| ARIANA | Accounting, finance, tax and ERP |
| ARIA | Social, communications, services and listings — no accounting/ERP |
| ARMIN MARKET | Buyer requests, supplier quotations and sourcing |

Every product must independently own its repository, runtime/deployment, database/storage/backup, identity/authorization, API, owner administration, product-scoped AI capability, revenue lifecycle, tests and release gates. No product depends on VAYRO or DANA. See [the corrected product boundaries and verified repository inventory](docs/PRODUCT-BOUNDARIES.md).

## Legacy source inventory — not a product roadmap

The following implementation notes describe code that exists in this historical repository. They are not authorization to continue VAYRO/DANA as applications, and they are not proof that any of the eleven products is operational.

### Historical implementation notes — 2026-11-26

The main branch historically included:
- Product-family and task-engine foundation.
- Tenant-scoped conversation APIs, Persian RTL conversation list/detail UI, active/archive views, pagination, full-text search and bounded JSON export.
- DANA conversation context and transactional persistence.
- Provider-neutral encrypted S3-compatible database backup and isolated-restore workflows.
- Android WebView wrapper and Gradle debug-build workflow.

Historical exact-head CI and CodeQL results were source-level checks only. They did not prove production acceptance, live backup/restore, security certification or product independence. Any code reused by a target product must first pass ownership, dependency, data-flow, security and license review and be moved only through that product's own reviewed PR.

### Historical infrastructure and release blockers

The previous VAYRO implementation recorded these unresolved issues; all must be rechecked before any reuse:
- A legacy Supabase schema/migration mismatch and missing public RLS policies/runtime roles.
- No verified independent legacy hosting; VAYRO-named services inside other product hosting must not be treated as independent.
- No evidenced encrypted off-provider backup plus successful isolated restore.
- Production email delivery, legally approved payment lifecycle and reconciliation not proven.
- Android source/build/device/signing gates incomplete.
- Archive binary storage, bulk export jobs and retention/legal hold incomplete.
- DANA provider configuration and complete tool orchestration not proven.
- The eleven target products are not all independently implemented, deployed and acceptance-tested.

These are legacy observations, not a current live audit. Do not execute migrations, deploy, alter DNS, change secrets, activate payments or delete resources based on this README.

## Stack historically present

- Next.js App Router, React and TypeScript
- PostgreSQL and Prisma
- Zod input validation
- GitHub Actions CI, CodeQL and isolated PostgreSQL integration tests
- Android WebView wrapper with Gradle / Java 17 / Android SDK 35
- Provider-neutral S3-compatible encrypted backup workflow

## Local development

1. Install Node.js 22 or later and PostgreSQL 17.
2. Copy `.env.example` to `.env` and configure a private development `DATABASE_URL`.
3. Run `npm ci`.
4. Run `npm run db:generate`.
5. Run `npm run dev`.

## Commands

- `npm test`
- `npm run test:integration`
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npm run db:validate`

Do not run production migrations from this repository. Never commit secrets, production credentials, signing keys, customer data or backups.
