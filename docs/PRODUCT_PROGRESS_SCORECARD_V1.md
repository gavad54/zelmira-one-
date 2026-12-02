# VAYRO Product Progress Scorecard — v1.0

**Effective date:** 2026-12-02  
**Authority:** VAYRO mother-platform governance  
**Scope:** VAYRO, ARIA, ARIANA, LEADORA and ARMIN MARKET. DANA is an internal VAYRO orchestration capability, not a separately scored product. The legacy names ARVAND, CHARSU, GANJINEH, NEGAH, SEPEHR, NAMA and PAYAM remain in the family inventory; they are not represented as independently released apps without a separate repository/runtime and acceptance evidence.

## 1. Fixed weighted model

| Dimension | Weight | What is measured |
|---|---:|---|
| Architecture and product contracts | 15% | approved boundaries, domain model, API contracts, dependency and data ownership |
| Real implementation | 35% | executable user workflows, persistence, integrations, error handling and operational behavior |
| Testing and verification | 20% | unit, integration, security, migration, contract, Android and end-to-end evidence |
| Security and product isolation | 15% | authentication, authorization, tenant isolation, RLS, secrets, auditability and cross-product boundaries |
| Release and operations | 15% | deployment, monitoring, backup/restore, signing, device validation, UAT and rollback |

The weights are fixed across all products. Product-specific criteria may be added beneath a dimension, but must not change its dimension weight without a versioned governance decision.

## 2. Scoring rules

Each criterion has one status:

- **PASS = 100**: the exact criterion passed and immutable evidence is recorded.
- **PARTIAL = 1–99**: only the evidenced portion is credited; the numeric score, scope and evidence are mandatory.
- **FAIL = 0**: a fresh check failed; the failure evidence is mandatory.
- **UNVERIFIED = 0**: evidence is absent, stale, tied to a different commit, or insufficient.
- **NOT_APPLICABLE**: excluded from the denominator only with an owner-approved rationale and supporting evidence. It cannot be used to hide a missing capability.

Every evidence record must identify the repository, exact commit SHA or immutable artifact, check/run ID or test report, observation timestamp, and environment. CI evidence is valid only for the exact SHA it tested. A merged PR does not automatically transfer its CI result to later commits.

### Published score and coverage

- **Verified progress score** = sum of (criterion weight × criterion score) / 100.
- **Evidence coverage** = percentage of total rubric weight backed by current evidence, including evidence of a failure.
- Missing or UNVERIFIED criteria contribute zero; they are never silently removed from the denominator.
- A headline percentage may be published only when overall evidence coverage is at least 80% and every dimension has at least 60% evidence coverage.
- Below that threshold, report **NOT RATED** plus the verified lower-bound score and coverage. Do not present an incomplete score as the product's actual completion percentage.
- Report source-code progress separately from production/release readiness. A high engineering score cannot override a blocked release gate.

## 3. Mandatory release gates

A product remains **RELEASE BLOCKED** until all applicable gates have fresh evidence:

1. Deployed production commit exactly matches the approved source commit.
2. Independent encrypted backup artifact exists and its checksum/metadata validate.
3. Restore succeeds on a separate isolated target and schema/data/security invariants pass.
4. Release artifact is signed with the approved key and signature is verified.
5. Android artifact installs and runs on a real device; screenshots/logs/build identity are retained.
6. Owner UAT passes and explicit release approval is recorded.

A CI build, Docker build, generated APK, health endpoint, or successful migration replay in disposable CI is not a substitute for these gates.

## 4. Assessment workflow

For every assessment cycle:

1. Refresh repository default branch, open PRs, base/head SHA, changed files and exact-head checks.
2. Refresh live runtime and infrastructure observations read-only; label inaccessible sources UNVERIFIED.
3. Inventory product requirements and executable workflows; map each criterion to evidence.
4. Calculate score and evidence coverage with the versioned scorecard tool.
5. Independently evaluate release gates; set release state to BLOCKED if any required gate is missing or failed.
6. Record the assessment snapshot with date, exact source SHAs, run IDs, blockers and next action.
7. Reassess after material code, infrastructure or evidence changes. Never carry forward a PASS to a different SHA without re-verification.

## 5. Initial baseline — 2026-12-02

The rubric and machine-readable registry are established, but the per-criterion product inventories have not yet been populated and independently verified. Therefore the initial product scores are **NOT RATED**; no fabricated percentage is published.

Current observations that must be reflected in the first evidence-backed assessment:

- VAYRO PR #80 has exact-head CI, CodeQL and lockfile validation PASS on `87603d65ebcc9e38898ac57d3c6fa15cfd2e7d2c`; it remains Draft and unmerged.
- VAYRO PR #81 CodeQL passed, but VAYRO CI failed on the locked dependency audit because the base branch still resolves vulnerable `cross-spawn 7.0.0–7.0.6`. The separate PR #80 fix is not merged and does not change main.
- ARIA PR #3 exact-head CI, web-catalog CI and CodeQL passed on `41cd4770e6f9ea8eacda42b2798768d72aedd021`; the PR is Draft and targets another engineering branch, not main.
- ARIANA PR #1 exact-head CI and CodeQL passed on `f1983d9e03dbd9925789c0dd642e2183ec7de7fb`; the PR is Draft.
- LEADORA PR #54 exact-head regression/security, Android test APK, CI and CodeQL passed on `a45c750ecda9579ef0a31c4fb50e95bafd31c0e8`; the PR is Draft.
- ARMIN MARKET PR #2 CodeQL passed, Android APK build passed, but Dependency Review failed because GitHub Dependency Graph is disabled; the PR is Draft.
- Railway currently exposes only the ARIA Web and LEADORA projects. The VAYRO-named services inspected in those projects have failed latest deployments; staged Railway changes remain unapplied.
- VAYRO-CORE is ACTIVE_HEALTHY, but the read-only inventory reports 11 public tables, zero registered migrations, RLS enabled on all 11 tables and zero RLS policies. No production migration or policy change is authorized by this scorecard.
- No verified independent encrypted backup plus isolated restore, real-device VAYRO install/run, or owner UAT evidence is currently recorded.

These observations are evidence inputs, not a completed product score. Re-check them before each subsequent assessment.

## 6. Temporary CI security prerequisite

The scorecard PR also carries the same `cross-spawn 7.1.0` lockfile remediation and regression test as PR #80. This is intentionally duplicated only to ensure the scorecard branch is tested against a dependency tree that passes the repository's mandatory audit while PR #80 remains unmerged. After one security patch is merged, reconcile the other PR to avoid maintaining duplicate changes.

## 7. Governance and safety

- No PR merge, production deployment, production migration, schema/data mutation, secret change, paid resource, DNS change or release approval is implied by this scorecard.
- Product boundaries remain fixed: ARIA does not own accounting/ERP; ARIANA does. LEADORA and ARMIN MARKET remain independent products. DANA remains internal to VAYRO.
- A catalogue entry, placeholder screen, static prototype, adapter contract or planned module is not a completed executable workflow.
- Preserve historical capabilities and identifiers. Any removal or consolidation requires an explicit crosswalk, regression evidence, backup/restore and the approvals applicable to that change.

## 8. Machine-readable source

The canonical weights, status rules, product registry and release gates are in `governance/product-progress-scorecard.v1.json`. The scoring utility and tests are intended to make arithmetic deterministic and prevent unverified evidence from being counted as complete.
