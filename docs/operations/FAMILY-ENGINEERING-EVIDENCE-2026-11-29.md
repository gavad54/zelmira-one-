# VAYRO family engineering evidence — 2026-11-29

**Snapshot time:** 2026-11-29, approximately 13:37 Asia/Tehran  
**Scope:** read-only inspection of GitHub PRs/Actions, Railway environments and HTTP metrics, and Supabase VAYRO-CORE.  
**Safety boundary:** no production deploy, merge, DNS change, secret read/write, Railway config commit, Supabase write/DDL/migration/grant/policy change, or payment action was performed. The only repository write for this snapshot is this documentation file on a development branch.

## 1. Repository and PR state

### VAYRO — PR #47

- URL: https://github.com/gavad54/zelmira-one-/pull/47
- State: **closed / merged** on 2026-11-26 08:15:28 UTC. This merge occurred before this run.
- Base: `main`; head: `upgrade/full-independent-product-family-modules-2026-11-20`.
- Head SHA: `479f144962ce16c98ce22d44b84bc5005d964652`.
- Merge commit: `20e65253e45cbd43a5e64967745d453a6262e743`.
- PR scope: 76 files; +7,783 / -119.
- Exact-head checks: VAYRO CI run `45760049320` PASS; CodeQL `45760049533` PASS; npm lockfile validation `45760049224` PASS.
- These checks are attached to the PR head SHA above; they are not a claim that the merge commit or live deployment has been independently re-tested.
- New development includes durable Goal/Epic/Feature planning, recurring schedule records/materialization, agent registry, schedule worker, and isolated PostgreSQL role/recovery tests. The code is not proof of a deployed autonomous runtime.

### VAYRO — PR #48 (additional open security PR)

- URL: https://github.com/gavad54/zelmira-one-/pull/48
- State: **open / Draft / not merged**; GitHub currently reports `mergeable=false`.
- Head SHA: `1d933290ae34def21f78ce265d5261727bfd8017`; head branch `security/effect-redos-patch-2026-11-20`.
- Against current `main` SHA `527db3a8051c3eef15c974c43ded4b6e755a75b3`, compare reports **3 commits ahead / 9 behind / diverged**. Do not merge until the branch is reconciled and re-tested on its new exact SHA.
- Current `main` already pins `effect` to `3.22.1` in both `package.json` and `package-lock.json`; the advisory threshold recorded in PR #48 is patched at `3.22.1`, and PR #47's exact-head CI (including `npm audit`) passed. PR #48's `3.22.2` override may therefore be superseded/redundant. **WAITING_FOR_OWNER:** decide whether to close it or retain the additional patch-level update; no automatic rebase or close was performed.
- Exact-head VAYRO CI `44798525138`, CodeQL `44798525075`, and lockfile validation `44798525417` all PASS. The checks do not resolve the current branch divergence.

### ARIA — PR #3

- URL: https://github.com/gavad54/aria-android/pull/3
- State: **open / Draft / not merged**.
- Base: `engineering/aria-functional-redesign-2026-11-19`; head: `engineering/aria-preserve-all-capabilities-2026-11-19`.
- Head SHA: `41cd4770e6f9ea8eacda42b2798768d72aedd021`; 356 changed files.
- Exact-head ARIA CI `46190205993` PASS; web catalog CI `46190206052` PASS; CodeQL `46190205987` PASS. ARIA CI includes `npm audit --omit=dev --audit-level=moderate`.
- The PR preserves the canonical module/lineage inventories. The 191 adapter requirements remain unmapped, inactive and not approved; do not activate a provider without owner/provider selection and sandbox/E2E evidence.
- **Archive verification performed in this run:** two Library copies of `ARIA_32_RUNTIME_FIXES_RELEASE_READINESS_SOURCE.zip` matched the PR's expected SHA-256 `6ebe65d8058ef83c9b8a0845054dd4fd01068cf249cdf29492d8fa6d451e0be9`; ZIP integrity passed. The verified archive contains 458 files. Static checks passed: project manifest, 639-module/three-registry parity, no-loss digest `ac34bf27ba9916b0a2dfd5b52a63b32474306203a35719af1435b77bced08768`, bounded API executor (4 workers / 128 queue), and Java syntax parsing.
- This is static/source evidence only. The archive has **not** been imported into the canonical repository in this run; no Android APK/AAB build, signing, install, device test or UAT was performed. Several older duplicate Library ZIPs have different hashes; only the copies matching the PR checksum were treated as the candidate.

### ARIANA — PR #1

- URL: https://github.com/gavad54/ARIANA/pull/1
- State: **open / Draft / not merged**.
- Base: `main`; head: `engineering/ariana-v0.38-standalone-bootstrap`.
- Head SHA: `f1983d9e03dbd9925789c0dd642e2183ec7de7fb`; 13 changed files.
- Exact-head ARIANA CI `46133513036` PASS; CodeQL `46133513092` PASS. CI runs nine focused JWT configuration tests plus `pip-audit`; it does not yet run the full application archive suite.
- **Archive verification performed in this run:** `ARIYANA_v0.45_COMMERCIAL_HARDENED.zip`, 410,814 bytes, SHA-256 `5505e312312d4518d08c4b1bdac06746db5ee3c8c7f4b0b7b14b27fc2eb18516`, matched its separate checksum; ZIP integrity passed; 246 files extracted; full archive tests: **121 passed, 1 skipped**; Python compile and JavaScript syntax checks passed.
- The archive is not imported into the canonical repository. Preserve the current PR's hardened `backend/app/auth/settings.py` and `security.py`: the archive's legacy auth file contains a fixed development-secret fallback and must not overwrite the current no-fixed-fallback / production-required / ephemeral-development implementation.
- Archive test success does not prove PostgreSQL/RLS, tenant isolation, migrations on a live DB, Android signing, external tax/payment integrations, backup/restore or UAT.

### LEADORA — PR #54

- URL: https://github.com/gavad54/LEADORA/pull/54
- State: **open / Draft / not merged**.
- Base: `main`; head: `fix/disable-participation-contracts-2026-11-20`.
- Head SHA: `a45c750ecda9579ef0a31c4fb50e95bafd31c0e8`; 13 changed files.
- Exact-head LEADORA CI `45621207271` PASS; regression/security tests `45621207228` PASS; Android debug test APK job `45621207111` PASS; CodeQL `45621207311` PASS. The two Python workflows include `pip-audit`; the recorded suite has 102 tests.
- Debug APK compilation is not commercial signing or real-device UAT. The application still needs live runtime parity, tenant isolation, backup/restore and owner acceptance.

### ARMIN MARKET — PR #2

- URL: https://github.com/gavad54/Armin_market/pull/2
- State: **open / Draft / not merged**.
- Base: `main`; head: `architecture/market-intelligence-integration-2026-11-19`.
- Head SHA: `0aec0115b09a7c04559117f60c7f5cb3ab15b160`; 12 changed files.
- Exact-head Android APK Build run `46132816135`: the `build` job PASS, but `dependency-review` FAIL. The job log says Dependency Review is unsupported because GitHub Dependency Graph is disabled. CodeQL `46132816158` PASS.
- This is a repository-setting blocker, not evidence that a package vulnerability was found. **WAITING_FOR_OWNER:** enable Dependency Graph in repository security settings, then rerun Dependency Review. No setting was changed.
- The APK is a debug build; the current product source remains an offline/demo UI without a verified live marketplace backend, order lifecycle or real-device UAT.

## 2. Railway — read-only snapshot

Only two Railway projects were returned:

- `ARIA Web` — project ID `c936dddd-5aa7-46d9-bd04-aa77f2164586`.
- `LEADORA` — project ID `806faa38-6cdd-4a6a-bad4-0e94cf6070fa`.

There is **no dedicated VAYRO Railway project** in the accessible project list.

### ARIA Web / VAYRO service

- Production service is configured from `gavad54/zelmira-one-`, branch `main`; one replica configured, but runtime status is **offline** and no active deployment is reported.
- Latest retained failed deployment is `6354aa02-a334-4457-a46d-5f41188845a5`, failure stage `HEALTHCHECK`; no successful active deployment is evidenced. The service has domain `vayro-production.up.railway.app`, no mounted volume and no bucket.
- A staged, unapplied patch `b9d85124-4dfe-42fe-8fe2-136f239987b0` contains three changes creating another VAYRO service from branch `brand/vayro-name-only`, commit `6602c54eea9312589129b79304c38e25c9d338c4`. It remains **STAGED**, not live. It was not accepted or deployed.

### LEADORA project

- A second service named `VAYRO` is configured from `security/mfa-session-endpoint-gates`; its latest retained failure is a build-image failure on commit `0b7d70d420371e670e9082cfdba573241749b172`. The build log reports `AUTH_DATABASE_URL is required in production`. It has no service domain and no volume.
- `leadora-web` is configured from `gavad54/LEADORA`, branch `main`, source commit `7d92398a8e8e9b457fdfbf5f4dd1b75250506df7`; it is **offline**, has no active deployment, and has a live 500 MB volume mounted at `/data`.
- Both VAYRO service copies and the LEADORA web service report offline/no active deployment. The environment summary's zero issue count is not evidence of healthy runtime when no active deployment exists.
- HTTP metrics returned zero samples/requests in the inspected 24-hour windows. Direct public endpoint checks were inaccessible through the available web reader, so HTTP health is **UNVERIFIED**. Webhook lists were empty; monitor listing was unavailable because Railway Automations was not enabled for this connection.

No Railway staged patch was committed, no variables or secrets were read, and no deployment/restart/configuration change was made.

## 3. Supabase VAYRO-CORE — read-only snapshot

Project `wdqhdnhpgxhmmfeyxwxr` is `ACTIVE_HEALTHY`, PostgreSQL `17.11.0.018`, region `eu-central-1`.

- Supabase migration history returned **zero applied migrations**.
- The inspected application schema has **11 public tables**, all with RLS enabled and all with zero rows.
- A read-only `pg_policies` query returned **zero public RLS policies**; Security Advisor reports 11 `rls_enabled_no_policy` findings.
- No `vayro_*` runtime roles were found. The inspected role list contained `anon`, `authenticated` and `service_role`; the public table-grant view returned only `postgres` grants.
- Performance Advisor reports 10 unused indexes; with the inspected application tables empty, this is not a reason to drop indexes. Health Advisor returned no findings.
- RLS enabled with no policies is not evidence of tenant-safe application access. The live catalog, role/grant/policy baseline and repository schema remain unreconciled.

All Supabase operations in this run were read-only SELECT/metadata/advisor calls. No SQL write, DDL, migration, grant, policy or data change was executed.

## 4. Product-family boundaries and runtime truth

- DANA remains an internal VAYRO command/coordination capability, not an independent product.
- Independent repositories remain ARIA, ARIANA, LEADORA and ARMIN MARKET. Their PRs are still Draft/open and their release gates are not closed.
- The VAYRO product directory still preserves ARVAND, CHARSU, GANJINEH, NEGAH, SEPEHR, NAMA and PAYAM: six are marked planned; NEGAH is a prototype requiring service connection. None is represented here as an independently deployed product.
- ARIA remains without accounting/ERP; ARIANA owns accounting/ERP/tax; LEADORA owns distribution operations.
- VAYRO repository code contains task/goal/schedule/agent-worker implementations and isolated tests, but no evidence was found for a dedicated deployed VAYRO worker/scheduler service, real heartbeat/lease operation, OS-process restart drill, live recurring schedule E2E, encrypted off-site backup or isolated restore. The SQL restart-recovery test simulates lease expiry in disposable PostgreSQL; it is not a real process restart.
- Therefore this ChatGPT run and its daily cadence must not be described as a permanent independent Worker or uninterrupted autonomous runtime.

## 5. WAITING_FOR_OWNER / blocked work

1. **VAYRO hosting:** approve a dedicated VAYRO project/service and the intended worker service; review the existing staged Railway patch before any commit/deploy.
2. **VAYRO-CORE:** approve a reviewed baseline/migration plan, least-privilege roles/grants and tenant RLS policies only after backup/restore rehearsal; no live DB changes are authorized by this snapshot.
3. **ARMIN MARKET:** enable GitHub Dependency Graph, then rerun Dependency Review.
4. **ARIA adapters:** select/approve providers, regions and data boundaries before any adapter activation.
5. **ARIANA and ARIA source imports:** source archives and hashes are now verified, but they have not been imported. A controlled binary/tree transfer into the development branches and exact-head CI is still required; do not overwrite ARIANA's hardened auth files.
6. **LEADORA runtime:** resolve the protected production database credential/configuration and prove staging/runtime health, backup/restore and device UAT before release.

**Final state:** engineering evidence is improved and stored; production, commercial release and independent autonomous runtime remain **BLOCKED / NOT VERIFIED**. No progress percentage is asserted.


## Addendum — live refresh 2026-12-01 13:54 Asia/Tehran

This addendum supersedes the earlier snapshot only where the live observations below differ. All checks were read-only unless explicitly identified as GitHub development-branch commits.

### 1. GitHub exact-head refresh

| Repository / PR | Current state | Exact head SHA | Exact-head workflow evidence |
|---|---|---|---|
| VAYRO #47 | closed, merged 2026-11-26 | `479f144962ce16c98ce22d44b84bc5005d964652` | VAYRO CI `45760049320`, CodeQL `45760049533`, lockfile `45760049224`: all success |
| ARIA #3 | open, Draft, unmerged | `41cd4770e6f9ea8eacda42b2798768d72aedd021` | ARIA CI `46190205993`, web catalog `46190206052`, CodeQL `46190205987`: all success |
| ARIANA #1 | open, Draft, unmerged | `f1983d9e03dbd9925789c0dd642e2183ec7de7fb` | ARIANA CI `46133513036`, CodeQL `46133513092`: both success |
| LEADORA #54 | open, Draft, unmerged | `a45c750ecda9579ef0a31c4fb50e95bafd31c0e8` | CI `45621207271`, regression/security `45621207228`, Android test APK `45621207111`, CodeQL `45621207311`: all success |
| ARMIN MARKET #2 | open, Draft, unmerged | `510e5cb14c6eb1887c7213a305003768e46029d8` | New exact-head Actions runs were not returned at snapshot time; verification is pending |

PR #47 is confirmed merged; its PR-head checks above are not evidence of a separate test run on the merge commit or current main. Current VAYRO main is `527db3a8051c3eef15c974c43ded4b6e755a75b3`; no PR-triggered workflow runs or combined statuses were returned for that exact SHA.

#### ARMIN MARKET — exact-head correction and new preservation fix

On parent SHA `ed3be25a818d52c35fc83f64643aeb9c3253befe`, workflow run `46407750005` concluded failure because the `dependency-review` job failed; the separate `build` job completed successfully, including domain unit tests and debug APK build. CodeQL run `46407750015` succeeded. The failure is the repository's disabled Dependency Graph setting, not an Android build failure and not evidence of a dependency vulnerability.

Three commits were added to the existing PR #2 development branch:

- `0ada7d702edee8b1e680629afe755872530599fd` — `MarketCartSnapshotCodec.kt` now rejects unknown snapshot versions instead of treating them as an empty cart.
- `f226277ddb854659854a5d794ec89682e1eda224` — `MainActivity.kt` preserves an incompatible local snapshot, blocks accidental overwrite, and offers only an explicit user-selected reset.
- `510e5cb14c6eb1887c7213a305003768e46029d8` — updates the codec regression test for missing versus unsupported snapshot versions.

The PR head is now `510e5cb14c6eb1887c7213a305003768e46029d8`. No test or build result is claimed for this new SHA until its own Actions run completes. Dependency Graph enablement remains **WAITING_FOR_OWNER**.

### 2. Railway — refreshed read-only state

Accessible projects remain only `ARIA Web` (`c936dddd-5aa7-46d9-bd04-aa77f2164586`) and `LEADORA` (`806faa38-6cdd-4a6a-bad4-0e94cf6070fa`). There is still no dedicated VAYRO Railway project.

**ARIA Web / production**
- Live service `aria-web` has one configured replica, no mounted volume or bucket, and its latest deployment `6354aa02-a334-4457-a46d-5f41188845a5` is FAILED.
- Staged patch `b9d85124-4dfe-42fe-8fe2-136f239987b0` is STAGED, updated 2026-12-01 07:38:42 UTC, seven changes, non-destructive. It would repoint the existing service from the live VAYRO repository/main source to the ARIA repository/feature branch, and create a separate VAYRO service from `gavad54/zelmira-one-`, branch `brand/vayro-name-only`, commit `6602c54eea9312589129b79304c38e25c9d338c4`.
- This patch is pending, not live. It was not accepted or deployed. **WAITING_FOR_OWNER:** review the service repoint and staged VAYRO branch/commit before any production config commit.

**LEADORA / production**
- Service `VAYRO` is live-configured from `gavad54/zelmira-one-`, branch `security/mfa-session-endpoint-gates`, one replica, no volume; latest deployment `f2f67daf-5d15-4dc1-91e2-3596fe521d6d` is FAILED (commit `0b7d70d420371e670e9082cfdba573241749b172`).
- Service `leadora-web` has a live 500 MB volume `leadora-data` mounted at `/data`, but no active latest deployment. Its staged patch changes its source from `main` to `feature/owner-ai-command-center` and adds encrypted variables named `LEADORA_BACKUP_DIR` and `LEADORA_DB`; values were redacted and not read.
- Patch `9f5c6c21-3e1d-4d9f-a829-32b1ea9c4138` is STAGED, updated 2026-12-01 07:42:41 UTC, six changes, non-destructive. It was not accepted or deployed. **WAITING_FOR_OWNER:** review the staged branch and encrypted configuration additions before any production commit.

HTTP metrics returned zero samples and zero requests in the preceding 24 hours for `aria-web`, `VAYRO` under LEADORA, and `leadora-web`. This is not a successful health check. Both project webhook lists are empty. Monitor listing remains UNVERIFIED because Railway Automations is not enabled for this connection.

### 3. Supabase VAYRO-CORE — refreshed read-only state

Project `wdqhdnhpgxhmmfeyxwxr` remains `ACTIVE_HEALTHY`, PostgreSQL `17.11.0.018`, region `eu-central-1`.

- Migration history: zero applied migrations.
- Public application schema: 11 tables; all 11 have RLS enabled; all 11 have zero rows.
- Security findings: 11 `rls_enabled_no_policy` findings.
- Performance findings: 10 unused-index findings. No index was dropped or altered.
- Health findings: none.
- No live schema, data, role, grant or policy mutation was performed.

RLS enabled without policies remains an unresolved security/configuration gate. No production SQL write, DDL, migration, grant or policy operation is authorized by this audit.

### 4. Runtime and release decision

The Railway state shows staged production changes but no verified active VAYRO runtime. The two VAYRO service configurations are not a dedicated independent VAYRO project; one is failed and one proposed service is still staged. HTTP request metrics are empty. The Supabase project has no applied migration history and no RLS policies. Consequently, the family remains **DEPLOYMENT BLOCKED / AUTONOMOUS RUNTIME NOT VERIFIED**.

No Railway patch was accepted, no deployment/restart was triggered, no secret value was read, no Supabase write was performed, and no PR was merged.


## Addendum 2 — exact-head follow-up verification

### ARMIN MARKET PR #2

The new head `510e5cb14c6eb1887c7213a305003768e46029d8` was subsequently verified by:
- Android workflow run `46627127111`: overall workflow conclusion **failure** only because `dependency-review` failed; the separate `build` job passed, including domain unit tests, debug APK assembly and artifact upload.
- CodeQL run `46627127182`: **success**.
- Uploaded artifact: `armin-market-debug-apk`, 9,173,985 bytes, ZIP digest `sha256:0c89dadf95670744d6fb9564e4cf3d835b43877a0bb57b9230a8f19c9dcbad13`. This is a debug/test artifact, not a release-signed APK or device UAT.
- Dependency Review remains blocked by the repository's disabled Dependency Graph setting. No settings were changed.

### Supabase access detail

Additional read-only catalog queries confirmed:
- `pg_policies` returns **zero** policies for the `public` schema.
- The observed `information_schema.role_table_grants` entries are granted only to `postgres`; no table grants were returned for `anon`, `authenticated` or `service_role`.
- Among the inspected standard roles, `anon`, `authenticated` and `service_role` cannot log in directly; `service_role` has `rolbypassrls=true`. No `vayro_app`, `vayro_auth`, `vayro_task_worker`, `vayro_task_scheduler` or `vayro_platform` roles were found.

This confirms a missing application-role/policy baseline, but the absence of table grants to API roles means these findings alone do **not** prove public table exposure. The schema remains unready for the intended application runtime until the least-privilege role/grant/policy model is reviewed and applied through an authorized, separately backed-up migration process.


## Addendum 3 — VAYRO CI dependency-security blocker (2026-12-01)

### PR #78 — worker shutdown change

- PR: https://github.com/gavad54/zelmira-one-/pull/78
- Exact head: `0e342bc1dcd8cdf03a8310c718e86ce8ba22a469`.
- CI run `46627732663` failed at `npm audit --audit-level=moderate` before unit tests, Prisma validation, lint, typecheck, production build or integration tests could run.
- The reported package was `cross-spawn@7.0.6`, pulled by the development dependency ESLint via range `^7.0.6`. The current GitHub-reviewed advisory GHSA-ghv9-86vm-4v8m / CVE-2026-137199 marks `>=7.0.0 <7.1.0` affected and `7.1.0` patched.
- This is a critical dependency-security gate in the development toolchain. The observed dependency path does not by itself prove a production-runtime exposure.

### PR #79 — lockfile-only remediation

- PR: https://github.com/gavad54/zelmira-one-/pull/79
- Exact head: `9494c7b5085c750353245864f60caf0397b8879f`.
- Only `package-lock.json` changed: `cross-spawn` is pinned by the lock to `7.1.2`, which is above the advisory's patched floor `7.1.0`; registry URL and SHA-512 integrity are recorded.
- Lockfile validation run `46628511068`: PASS.
- VAYRO CI run `46628510974` and CodeQL run `46628510954`: IN_PROGRESS at this snapshot; no final result is claimed.
- PR #79 remains Draft/open and unmerged. PR #78 remains blocked until the dependency remediation is integrated into the base and the worker change is re-tested on its own exact head. No merge or production action was taken.


## Addendum 4 — dependency remediation verified; worker PR retest queued

### PR #79 exact-head verification

For head `9494c7b5085c750353245864f60caf0397b8879f`:
- VAYRO CI run `46628510974`: **PASS**.
- npm lockfile validation run `46628511068`: **PASS**.
- CodeQL run `46628510954`: **PASS**.
- CI passed `npm ci`, `npm audit --audit-level=moderate`, unit tests, Prisma generation/validation, isolated PostgreSQL migration and catalog reconciliation, RLS/FORCE-RLS coverage, auth/worker/scheduler/platform role-boundary tests, recurring schedule and goal reconciliation, dependency-gated task claims, stale-lease recovery tests, tenant isolation, lint, typecheck, production build, Docker image build and PostgreSQL/production-HTTP integration tests.

This verifies the lockfile-only security remediation on its exact SHA. It does not prove a production deployment or Windows device execution.

### PR #78 updated exact head

The worker-shutdown branch now also contains the same patched `cross-spawn@7.1.2` lockfile entry so its CI can execute without bypassing the security gate.

- PR #78 current head: `d6ae6fbe306b55963930b727101c4807c3e41054`.
- New exact-head VAYRO CI run: `46629169626` — **IN_PROGRESS** at this snapshot; dependency installation is still running.
- New lockfile validation run: `46629169532` — **IN_PROGRESS**.
- New CodeQL run: `46629169489` — **IN_PROGRESS**.

The standalone security PR #79 remains open/Draft as the isolated lockfile remediation. PR #78 remains open/Draft; no merge or deployment was performed.
