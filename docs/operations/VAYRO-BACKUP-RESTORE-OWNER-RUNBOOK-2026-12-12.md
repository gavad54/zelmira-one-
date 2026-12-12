# VAYRO Backup and Restore — Protected Configuration Runbook

**Date:** 2026-12-12  
**Scope:** VAYRO-only GitHub Actions environments.  
**Status:** Configuration inventory only. No secret values are included or changed by this document.

## 1. Why this is currently blocked

The scheduled backup run inspected during the 2026-12-12 audit stopped in its first validation step because the protected configuration was absent. It did not install backup tools, connect to PostgreSQL, create a dump, encrypt data or upload an object. A workflow file and a schedule are not proof of a backup.

## 2. GitHub Environments

Create/verify two GitHub Environments in repository settings:

- `vayro-backup`: used by `.github/workflows/vayro-db-backup.yml`.
- `vayro-restore`: used by `.github/workflows/vayro-db-restore-drill.yml`.

Apply least privilege to environment access. Require owner approval for restore drills. Do not allow arbitrary branches to use these environments; the workflows already gate jobs to `refs/heads/main`.

## 3. Required backup configuration

Configure the following in the `vayro-backup` environment only:

| Kind | Exact name | Purpose |
|---|---|---|
| Secret | `VAYRO_BACKUP_DATABASE_URL` | Dedicated read-only/backup PostgreSQL connection for VAYRO; never a shared product credential |
| Variable | `VAYRO_BACKUP_AGE_RECIPIENT` | Public age recipient used to encrypt backup files |
| Secret | `VAYRO_S3_ACCESS_KEY_ID` | Dedicated S3-compatible service identity |
| Secret | `VAYRO_S3_SECRET_ACCESS_KEY` | Secret key for that identity |
| Variable | `VAYRO_S3_BUCKET` | Private VAYRO backup bucket name |
| Variable | `VAYRO_S3_ENDPOINT` | HTTPS endpoint, without embedded credentials/query/fragment |
| Variable | `VAYRO_S3_REGION` | Provider region |

The S3 identity should be limited to listing the required bucket and writing/reading only the VAYRO backup prefix. Do not grant account-wide administration, bucket deletion, public ACL, or unrelated product access.

## 4. Required restore configuration

Configure the following in the `vayro-restore` environment:

| Kind | Exact name | Purpose |
|---|---|---|
| Variable | `VAYRO_PRODUCTION_DATABASE_HOST` | Production host used only to reject a same-host restore target |
| Variable | `VAYRO_PRODUCTION_DATABASE_NAME` | Production database name used only to reject same-name target |
| Secret | `VAYRO_ISOLATED_RESTORE_DATABASE_URL` | Dedicated disposable PostgreSQL 17 restore target, isolated from production |
| Secret | `VAYRO_BACKUP_AGE_IDENTITY` | Private age identity; store only in this protected environment |
| Secret | `VAYRO_S3_ACCESS_KEY_ID` | Read-only or prefix-limited S3 identity |
| Secret | `VAYRO_S3_SECRET_ACCESS_KEY` | Secret key for that identity |
| Variable | `VAYRO_S3_BUCKET` | Same private bucket as backup |
| Variable | `VAYRO_S3_ENDPOINT` | HTTPS endpoint |
| Variable | `VAYRO_S3_REGION` | Provider region |

Restore must target a dedicated empty PostgreSQL 17 database on a different host and with a different database name from production. The workflow rejects same-host and same-database targets and requires the explicit confirmation string. Never point `VAYRO_ISOLATED_RESTORE_DATABASE_URL` at production.

## 5. Backup acceptance

A backup is accepted only after all of the following are evidenced:

1. Workflow validation passes.
2. PostgreSQL dump completes and produces a non-empty custom-format dump.
3. Encryption completes using the public age recipient.
4. Encrypted object and checksum sidecar upload to the private bucket.
5. Remote object metadata/size read-back matches local file sizes.
6. A separate restore drill downloads the selected object and sidecar.
7. SHA-256 verification succeeds before decryption.
8. Decryption succeeds and `pg_restore --list` can read the archive.
9. Restore into an empty isolated PostgreSQL 17 target completes with `--exit-on-error`.
10. Post-restore relation, row-count, extension, RLS and policy checks pass.
11. Run URL, commit SHA, object key (not credentials), timestamp, checksums, target class and outcome are retained as evidence.

Object-size verification alone is not a restore test. A successful restore drill still does not prove that ownership/grants are preserved; the current dump intentionally uses `--no-owner --no-acl`, so role/grant reconstruction is a separate controlled procedure.

## 6. Operational safety

- Never commit secrets, connection strings, age private identities, S3 keys or database passwords.
- Never paste secrets into ChatGPT, issues, PR comments or workflow logs.
- Do not use another product's database, storage bucket, credentials or runtime.
- Do not create a new paid storage/database account or upgrade a plan without explicit owner approval.
- Do not trigger a restore drill until the isolated target and protected environment are verified.
- Keep backup and restore credentials separate where the provider supports it.
- Rotate credentials after any suspected exposure and review environment access.
- The owner should enter secrets directly in GitHub's protected Environment settings; the assistant cannot infer or manufacture the secret values.

## 7. Exact outstanding blocker

The workflows and configuration names are present in the repository. The protected environment values are not available to this audit, and the most recent scheduled backup attempt failed due to missing configuration. Therefore backup creation, remote read-back and independent restore remain **NOT VERIFIED** until a real successful run provides evidence.
