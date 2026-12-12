# VAYRO Independent Hosting — Owner Runbook

**Date:** 2026-12-12  
**Status:** Preparation only; no cloud resources, database, DNS, secrets or paid plans were changed.

## 1. Non-negotiable isolation boundary

VAYRO must run in infrastructure owned by VAYRO. Do not deploy it into the LEADORA Railway project, attach it to the LEADORA volume, reuse LEADORA variables, or share another product's database, identity, session, storage, credentials or runtime.

The live inventory checked on 2026-12-12 shows:

- Supabase project `VAYRO-CORE` is `INACTIVE`.
- No independent VAYRO Railway project is present.
- The legacy service named `VAYRO` is inside the LEADORA project, is offline, has a failed latest deployment, and has no variables, domains or volume.
- The LEADORA production environment has an unrelated staged patch. Do not accept, reject, edit or deploy that patch as part of VAYRO work.

Any new cloud resource, plan upgrade, storage bucket, domain purchase or other potentially billable action requires the owner's explicit approval first. Prefer a free tier only after checking its limits, retention, backup and production suitability.

## 2. Target topology

Create one independent Railway project named `VAYRO` with its own production environment. Within that project, keep these processes separate:

| Service | Runtime command / build | Public access |
|---|---|---|
| Web application | Build with repository `Dockerfile`; Node 22, Next.js standalone, port 3000 | Only service that receives the approved HTTPS domain |
| Task worker | `npm run worker:tasks` | No public domain |
| Schedule worker | `npm run worker:schedules` | No public domain |

Start with one task worker and one scheduler replica. Worker concurrency can be increased only after the lease, idempotency, shutdown and recovery behavior has been tested against the live VAYRO database. Do not expose worker or scheduler ports publicly.

The web service, task worker and scheduler may use the same VAYRO-owned PostgreSQL cluster, but each must use its own least-privilege database identity. They must not share credentials.

## 3. Database prerequisite

The existing VAYRO-CORE project is PostgreSQL 17 but currently inactive. Do not assume its tables, migrations, grants or RLS are healthy. Before any activation, restore, replacement, migration or paid-plan change:

1. Obtain owner approval for the chosen database path and any cost.
2. Confirm a VAYRO-only project/cluster and PostgreSQL 17 compatibility.
3. Establish an encrypted off-site backup path.
4. Prove a restore into a separate empty PostgreSQL 17 target.
5. Inspect schema, migration ledger, roles, grants, RLS and FORCE RLS read-only.
6. Reconcile Prisma schema, migration files and live catalog before applying any migration.

Never point an isolated restore target at production. Never use another product's database.

## 4. Runtime environment variables

Set values only in the protected environment of the relevant VAYRO service. The repository `.env.example` contains placeholders, not credentials.

### Web application

- `DATABASE_URL`
- `AUTH_DATABASE_URL`
- `PLATFORM_DATABASE_URL`
- `TENANT_DATABASE_URL`
- `MIGRATION_DATABASE_URL` — only in a protected migration job; do not give it to the web runtime unless a separately reviewed deployment mechanism requires it.
- `NEXT_PUBLIC_APP_URL` — the verified VAYRO HTTPS origin.
- `NODE_ENV=production`
- `VAYRO_OWNER_BOOTSTRAP_TOKEN` — temporary, one-time bootstrap secret; remove after the first OWNER is safely created.
- Email variables only after the sender and delivery path are verified: `EMAIL_PROVIDER`, `EMAIL_API_KEY`, `EMAIL_FROM`.
- `TRUSTED_PROXY_HOPS` only after the exact hosting proxy chain has been verified.

### Task worker

- Required: `TASK_WORKER_DATABASE_URL`
- Optional tuning: `TASK_WORKER_ID`, `TASK_WORKER_LEASE_SECONDS`, `TASK_WORKER_POLL_MS`, `TASK_WORKER_HANDLER_TIMEOUT_MS`.
- Optional `VAYRO_GITHUB_READ_TOKEN` only if a private repository must be inspected. Use a fine-grained read-only token restricted to the required repository and metadata/Actions permissions.

The task worker database login must be non-superuser, non-owner, NOBYPASSRLS, and a member only of the approved `vayro_task_worker` role boundary. The worker must not receive migration or platform-owner credentials.

### Schedule worker

- Required: `TASK_SCHEDULER_DATABASE_URL`
- Optional tuning: `TASK_SCHEDULER_ID`, `TASK_SCHEDULER_POLL_MS`, `TASK_SCHEDULER_BATCH_SIZE`.

The scheduler database login must be non-superuser, non-owner, NOBYPASSRLS, and a member only of the approved `vayro_task_scheduler` role boundary. It must not reuse the task-worker, web, owner or migration credentials.

## 5. Migration and release sequence

1. Confirm the exact approved Git commit and successful CI, CodeQL and lockfile validation.
2. Complete backup and isolated restore acceptance before any production schema change.
3. Provision database roles and grants from reviewed migration SQL; verify effective role memberships.
4. Run `npm run db:migrate:deploy` only as a separately approved migration operation using `MIGRATION_DATABASE_URL`.
5. Deploy the web service to a private/staging URL first.
6. Verify owner login, MFA, session revocation, tenant isolation, RLS, email recovery and audit events.
7. Deploy task worker and scheduler separately; prove heartbeat, graceful shutdown, restart recovery, lease fencing, retry/dead-letter and idempotency.
8. Verify monitoring, alerting, backup schedule, restore drill and rollback.
9. Attach the approved VAYRO domain and TLS only after staging acceptance.
10. Obtain explicit owner approval before merge, production migration, deployment or public release.

## 6. Backup and restore environments

Use the repository's separate GitHub Environments:

- `vayro-backup`
- `vayro-restore`

Their exact secret and variable names, least-privilege storage requirements, PostgreSQL 17 isolation requirements and acceptance checklist are documented in [VAYRO Backup and Restore Owner Runbook](VAYRO-BACKUP-RESTORE-OWNER-RUNBOOK-2026-12-12.md).

Do not paste any credential, database URL, private key or token into ChatGPT, GitHub issues, PR comments or logs. Do not run a restore drill until the isolated target has been confirmed.

## 7. Current stop conditions

Deployment remains blocked while any of these are true:

- VAYRO-CORE remains inactive or its live schema and access controls are unverified.
- No independent VAYRO hosting project exists.
- Backup artifact and successful isolated restore are missing.
- Web, worker and scheduler credentials/roles have not been independently provisioned and tested.
- MFA, RLS, tenant isolation, monitoring, rollback and UAT are incomplete.
- Owner has not approved the candidate commit and release.

**This runbook prepares the owner handoff; it does not claim that any cloud resource has been created or that VAYRO is operational.**
