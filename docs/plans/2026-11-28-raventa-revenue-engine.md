# RAVENTA Revenue Engine Implementation Plan

> **For agentic workers:** Use the host's available task-by-task implementation workflow. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver RAVENTA's four initial paid service offers and seven operating capabilities through the five existing VAYRO apps, while preserving independent application ownership and proving the full lead-to-delivery-to-finance lifecycle.

**Architecture:** RAVENTA is an independently managed business workspace, not a sixth VAYRO app. Each application owns its domain records and exposes narrowly scoped, versioned APIs; no shared database, copied ORM models, or shared browser sessions. LEADORA owns CRM and sales operations, ARIA owns service/learning artefacts, ARMIN MARKET owns expert/listing/matching records, ARIANA owns all accounting records, and DANA owns orchestration metadata and aggregate reporting.

**Tech Stack:** VAYRO/DANA: Next.js 15, TypeScript, Prisma, PostgreSQL, Node test runner. ARIA: Node.js 22, CommonJS backend and Node test runner. ARIANA: Python/FastAPI target source is not yet imported into main; verify incoming branch before selecting runtime interfaces. LEADORA: FastAPI/Python, SQLite, pytest. ARMIN MARKET: Kotlin/Jetpack Compose Android shell plus a Python backend in its API MVP branch; backend maturity and deployment remain unverified.

## Global Constraints

- RAVENTA is not a sixth VAYRO app and does not acquire ownership of the five apps.
- Preserve the five app boundaries and all seven historic ARIA module keys.
- ARIA must not own accounting, financial ledgers, tax or ERP.
- ARIANA is the sole financial source of truth.
- No cross-app direct SQL, shared database, shared session cookie or copied Prisma models.
- Use versioned, authenticated, least-privilege service APIs; derive tenant/workspace access from server-verified identity and membership.
- Every command that can change external state requires explicit human authorization and audit logging.
- AI outputs remain drafts until reviewed; no fabricated references, earnings claims, credentials or guaranteed outcomes.
- Live payment, payouts, referrals, public customer onboarding, paid provider usage and production migrations remain disabled until independent release gates pass.
- No service is called operational solely because it exists in a catalogue or a green unit test.
- Each verification result must identify the exact commit SHA and environment.
- Do not merge or retarget existing application PRs as part of this plan. Respect their existing ownership and review gates.

---

## Repository dependency baseline

The current source audit found these repositories and active development heads:

| Area | Existing repository / PR | Head | Dependency |
|---|---|---|---|
| VAYRO architecture / DANA | `gavad54/zelmira-one-`, PR #65 | `d330354613b7b9f9761b675a182216df80d88a6a` | Five-app family must be reviewed and accepted before RAVENTA code depends on its canonical catalog. |
| ARIA | `gavad54/aria-android`, PR #3 | `392c55d981af5a9ff2eccf01c68ecce256d28459` | PR is Draft and based on the ARIA functional-redesign branch; review both dependency PRs and runtime evidence. |
| ARIANA | `gavad54/ARIANA`, PR #1 | `f1983d9e03dbd9925789c0dd642e2183ec7de7fb` | Draft scaffold only; full v0.38 source archive is not yet imported. |
| LEADORA | `gavad54/LEADORA`, PR #46 | `5492218f2a05e3d95af0751fad5056f42000f8f4` | Existing app and integration-boundary document; independent data/auth remains mandatory. |
| ARMIN MARKET | `gavad54/Armin_market`, PR #1 | `7b7dcc3540cc4f6d4b9ae5dca05ac3a6bbd33578` | Backend API MVP branch exists, but main Android shell has no connected commercial backend. |
| DANA | `gavad54/zelmira-one-` | PR #65 architecture head above | No standalone DANA repository was found; DANA source is currently in VAYRO monorepo. |

The heads above are audit references, not merge approvals. Re-fetch each PR head and checks before implementation because branch heads can move.

## Task 1: Define the shared RAVENTA integration envelope in VAYRO

**Files:**
- Modify: `src/lib/product-integration-contract.mjs` (observed)
- Modify: `src/lib/product-integration-contract.test.mjs` (observed)
- Create: `src/lib/raventa-integration-contract.mjs` (proposed; only if generic envelope cannot express RAVENTA-specific event ownership)
- Create: `src/lib/raventa-integration-contract.test.mjs` (proposed)
- Modify: `docs/RAVENTA_REVENUE_ENGINE_INTEGRATION_SPEC.md`

**Interfaces:**
- Consume: existing `assertProductIntegrationEnvelope(event)` from `src/lib/product-integration-contract.mjs`.
- Produce: RAVENTA event schemas for lead, discovery, proposal, order, delivery, expert assignment, invoice request and ARIANA financial reconciliation.
- Required envelope fields: event ID/type, schema version, timestamp, producer, tenant/workspace scope, correlation ID, idempotency key, actor and bounded JSON data.

- [ ] **Step 1: Add failing contract tests**

Test that:
- unknown producer is rejected;
- event schema version and timestamp are required;
- missing tenant/workspace scope, actor scope, correlation ID or idempotency key is rejected;
- oversized or deeply nested event payload is rejected;
- duplicate event ID/idempotency key is rejected by the consumer persistence layer;
- ARIANA is the only permitted producer for payment-reconciled and refund-reconciled events;
- DANA cannot publish financial source-of-truth events.

- [ ] **Step 2: Verify the relevant failures**

Run: `npm test -- --test-name-pattern="RAVENTA integration contract"` from the VAYRO repository.
Expected: the new tests fail because RAVENTA event ownership/consumer rules are not implemented.

- [ ] **Step 3: Implement the minimum contract**

Add a RAVENTA event schema/producer policy without changing the existing generic envelope's compatibility. Keep event payloads minimal and free of payment credentials, secrets and unnecessary personal data. Validate producer ownership at the server boundary, not from client-supplied fields.

- [ ] **Step 4: Verify focused pass**

Run: `npm test -- --test-name-pattern="RAVENTA integration contract"`.
Expected: all new contract tests pass; existing integration-contract tests remain green.

- [ ] **Step 5: Run VAYRO checks**

Run: `npm test`, `npm run typecheck`, `npm run lint`, `npm run db:validate`.
Expected: all existing checks pass on the exact branch head.

- [ ] **Step 6: Commit the passing deliverable**

`git add src/lib/product-integration-contract.mjs src/lib/product-integration-contract.test.mjs src/lib/raventa-integration-contract.mjs src/lib/raventa-integration-contract.test.mjs docs/RAVENTA_REVENUE_ENGINE_INTEGRATION_SPEC.md`

Commit message: `feat: define RAVENTA cross-app integration contracts`.

## Task 2: Deliver RAVENTA service cases and learning offers in ARIA

**Files:**
- Modify: `backend/aria-service-delivery.cjs` (observed on ARIA PR #3 head)
- Modify: `backend/server.js` or the actual route registration file identified on the current PR head (verify before editing)
- Modify: `test/aria-service-delivery.test.js` (observed)
- Modify: `test/aria-service-delivery-api.test.js` (observed)
- Modify: `docs/ARIA_SERVICE_DELIVERY_IMPLEMENTATION_2026-11-19_FA.md` (observed)

**Interfaces:**
- Consume: ARIA's existing service-delivery package/offer engine and authenticated tenant context.
- Produce: service-case creation, scoped deliverables, customer acceptance records, course/workshop catalogue and learning progress.
- ARIA owns service and learning artefacts; LEADORA owns the customer sales pipeline; ARIANA owns financial records.

- [ ] **Step 1: Add failing tests**

Cover:
- create AI AUDIT, ACADEMY PRO and INDUSTRY SOLUTIONS service cases for an authenticated workspace;
- reject unauthenticated requests;
- reject cross-account access to service cases and learning progress;
- prevent customer acceptance from an unrelated account;
- require a human reviewer before an AI-generated report becomes customer-visible;
- keep provider calls disabled when no approved provider is configured;
- prevent an ARIA service case from creating or mutating accounting records.

- [ ] **Step 2: Verify the relevant failures**

Run: `npm test -- --test-name-pattern="service delivery|RAVENTA"` from ARIA.
Expected: new RAVENTA-specific cases fail on the current PR head.

- [ ] **Step 3: Implement the minimum workflow**

Extend the existing service-delivery engine rather than creating duplicate service engines. Add explicit offer keys and workflow states; store only ARIA-owned service artefacts. Return billing references only after a separate approved request to ARIANA; do not create an invoice locally.

- [ ] **Step 4: Verify focused pass**

Run: `npm test -- --test-name-pattern="service delivery|RAVENTA"`.
Expected: all new service and learning workflow tests pass.

- [ ] **Step 5: Run ARIA full suite**

Run: `npm test` and `npm run check`.
Expected: full Node test suite and syntax check pass; no module inventory is reduced.

- [ ] **Step 6: Commit the passing deliverable**

Commit message: `feat(aria): add RAVENTA service and academy workflows`.

## Task 3: Deliver CRM lead-to-order workflow in LEADORA

**Files:**
- Modify: `app/lead_discovery.py` (observed)
- Modify: `app/commercial_ops.py` (observed)
- Modify: `app/main.py` (observed route entry point)
- Modify: `tests/test_lead_discovery.py` (observed)
- Modify: `tests/test_commercial_ops.py` (observed)
- Create: `tests/test_raventa_sales_workflow.py` (proposed)

**Interfaces:**
- Consume: existing LEADORA customer, lead-discovery and commercial-operations services.
- Produce: lead capture, qualification, proposal draft, approval record, accepted order and project status.
- LEADORA remains owner of CRM and sales-operation records. Do not copy LEADORA tables into VAYRO or ARIA.

- [ ] **Step 1: Add failing tests**

Cover:
- consented lead capture with source and owner;
- duplicate lead handling without duplicate customer creation;
- qualification/disqualification reason;
- proposal versioning and approval audit;
- role denial for unauthorized proposal approval;
- accepted proposal creates exactly one order under retry;
- cancelled/rejected proposals do not create orders;
- customer and workspace isolation on all read/write routes;
- no commission or payment success is inferred from a won deal.

- [ ] **Step 2: Verify the relevant failures**

Run: `pytest -q tests/test_raventa_sales_workflow.py`.
Expected: new tests fail until the complete state machine is connected.

- [ ] **Step 3: Implement the minimum workflow**

Reuse LEADORA's existing commercial services. Add the RAVENTA offer identifiers as metadata, not as new product ownership. Keep proposal and order transitions server-side, idempotent and audited. Any cross-app call must use a scoped connector with explicit timeout and failure behavior.

- [ ] **Step 4: Verify focused pass**

Run: `pytest -q tests/test_raventa_sales_workflow.py`.
Expected: all focused sales workflow tests pass.

- [ ] **Step 5: Run LEADORA suite**

Run: `pytest -q`.
Expected: all tests pass, including current security, commercial operations and route regressions.

- [ ] **Step 6: Commit the passing deliverable**

Commit message: `feat(leadora): add RAVENTA lead-to-order workflow`.

## Task 4: Deliver expert matching in ARMIN MARKET

**Files:**
- Modify: backend API files on `feat/armin-market-api-mvp-2026-11-19` branch after confirming exact paths (the PR #1 tree contains `backend/README.md`, `backend/requirements.txt`, and `backend/tests/test_market_api.py`)
- Modify: `backend/tests/test_market_api.py` (observed)
- Create: `backend/tests/test_raventa_expert_matching.py` (proposed)

**Interfaces:**
- Consume: existing buyer request, supplier/provider profile and offer APIs from the ARMIN MARKET API MVP branch.
- Produce: expert profile eligibility, skills/category match, availability response, assignment reference and access-expiry metadata.
- ARMIN MARKET owns provider/listing/matching records; it does not own project finance or CRM.

- [ ] **Step 1: Add failing tests**

Cover:
- expert profile requires declared skills and consent;
- matching filters by service category and stated availability;
- unverified profiles are not presented as verified;
- assignment is visible only to authorized project/customer/provider roles;
- assignment access expires or is revoked when the project closes;
- duplicate assignment requests are idempotent;
- no live payment, commission or payout is created.

- [ ] **Step 2: Verify the relevant failures**

Run: `pytest -q backend/tests/test_raventa_expert_matching.py`.
Expected: tests fail because the marketplace's current MVP branch does not yet expose the RAVENTA expert-matching contract.

- [ ] **Step 3: Implement the minimum workflow**

Extend the existing marketplace API MVP; do not treat the Android shell as the backend. Add matching and assignment references only. Keep payments and commissions disabled.

- [ ] **Step 4: Verify focused pass**

Run: `pytest -q backend/tests/test_raventa_expert_matching.py`.
Expected: focused expert matching and authorization tests pass.

- [ ] **Step 5: Run ARMIN backend suite**

Run: `pytest -q backend/tests`.
Expected: existing market API tests and new expert tests pass.

- [ ] **Step 6: Commit the passing deliverable**

Commit message: `feat(armin-market): add RAVENTA expert matching`.

## Task 5: Connect finance through ARIANA only

**Files:**
- No production source path is approved yet. First inspect the full-source import and schema on ARIANA PR #1 or its successor.
- Proposed after audit: ARIANA-owned invoice-request endpoint/service, ARIANA-owned financial tests, and a narrow connector in LEADORA or VAYRO that submits billing requests.
- Do not create a second ledger in VAYRO, ARIA, LEADORA or ARMIN MARKET.

**Interfaces:**
- Consume: approved order ID, customer reference, currency, amount, tax metadata and billing milestone from the originating app.
- Produce: ARIANA invoice reference, payment status, refund status and reconciliation event.
- ARIANA remains authoritative for invoice, receivable, payment, refund and accounting treatment.

- [ ] **Step 1: Inspect and verify the full ARIANA source**

Read the incoming v0.38 application archive, schema, migrations, authorization, financial calculation tests and release gates. Confirm the source tree is actually present in the branch.

- [ ] **Step 2: Add failing finance connector tests**

Test duplicate billing requests, amount/currency mismatch, unauthorized tenant, invalid order status, partial payment, refund/reversal, stale webhook, duplicate webhook and reconciliation mismatch.

- [ ] **Step 3: Implement the narrow billing request**

Only after source audit, add an idempotent invoice-request interface and read-only status response. Financial mutations remain inside ARIANA.

- [ ] **Step 4: Verify focused and full ARIANA tests**

Run the repository's verified test commands from the imported full source tree. Expected: financial invariants, tenant isolation and duplicate-event tests pass.

- [ ] **Step 5: Keep live payment disabled**

Only sandbox/test provider flows may be considered before legal, account, jurisdiction and payout/chargeback controls are independently approved.

- [ ] **Step 6: Commit the passing deliverable**

Commit message: `feat(ariana): add RAVENTA billing request integration`.

## Task 6: Add DANA aggregate management view

**Files:**
- Modify: `src/app/api/dana/generate/route.ts` only if the existing orchestration boundary is appropriate (observed; inspect before editing)
- Modify: `src/app/api/owner/goals/route.ts` only if an existing goal model can safely represent RAVENTA targets (observed; inspect before editing)
- Create: `src/lib/raventa-management-read-model.mjs` (proposed)
- Create: `src/lib/raventa-management-read-model.test.mjs` (proposed)
- Create: `src/app/api/raventa/management/summary/route.ts` (proposed; confirm route conventions and authorization first)

**Interfaces:**
- Consume: permission-filtered aggregate API responses/events from LEADORA, ARIA, ARMIN MARKET and ARIANA.
- Produce: lead funnel, delivery status, expert network status, learning metrics and finance summaries with source timestamp and freshness.
- DANA owns orchestration and read-model metadata only; it cannot mutate source records or ARIANA ledgers.

- [ ] **Step 1: Add failing tests**

Cover stale/missing source, currency mismatch, duplicate event, partial source outage, unauthorized workspace, role-filtered fields, and proof that DANA has no financial write path.

- [ ] **Step 2: Verify the relevant failures**

Run: `node --test src/lib/raventa-management-read-model.test.mjs`.
Expected: tests fail until source freshness, aggregation and role filtering are implemented.

- [ ] **Step 3: Implement read-only aggregation**

Use API/event contracts only. Show unavailable/stale sources explicitly; never convert missing data to zero. Do not combine currencies without a declared rate source/date/method.

- [ ] **Step 4: Verify focused pass**

Run: `node --test src/lib/raventa-management-read-model.test.mjs`.
Expected: all aggregation and fail-closed tests pass.

- [ ] **Step 5: Run VAYRO full checks**

Run: `npm test`, `npm run typecheck`, `npm run lint`, `npm run db:validate`.
Expected: all checks pass on the exact integration branch head.

- [ ] **Step 6: Commit the passing deliverable**

Commit message: `feat(dana): add RAVENTA management read model`.

## Task 7: End-to-end controlled pilot readiness

**Files:**
- Modify: per-repository integration tests and release evidence documents.
- Create: `docs/RAVENTA_PILOT_ACCEPTANCE.md` in VAYRO (proposed).
- No production database or deployment file is changed by this task.

**Interfaces:**
- Consume: lead, proposal, order, expert assignment, service delivery, customer acceptance and ARIANA reconciliation APIs/events.
- Produce: reproducible end-to-end test evidence, pilot checklist and release decision record.

- [ ] **Step 1: Add end-to-end tests**

Run one synthetic customer through lead → discovery → proposal → human approval → order → expert assignment (when needed) → service delivery → customer acceptance → ARIANA invoice request → test reconciliation. Verify retries and partial outages at each boundary.

- [ ] **Step 2: Verify the expected failure modes**

Test an unavailable app, expired service credential, duplicate event, wrong tenant, revoked consent, unapproved quote, failed delivery and reversed payment. Expected: fail closed, no duplicate order/payment, no cross-tenant data disclosure and an auditable reason.

- [ ] **Step 3: Run all app suites**

Run each repository's full unit/integration suite on the exact source SHA. Expected: no failed tests and no skipped security tests without an approved reason.

- [ ] **Step 4: Verify mobile and accessibility**

Check Persian RTL, English LTR, Android device behavior, keyboard/accessibility labels, empty/error/loading states and narrow screens in each relevant app.

- [ ] **Step 5: Review operational gates**

Verify independent backups/restores, monitoring, incident response, data retention, support ownership, adult authorized operator, terms/privacy, jurisdictional legal/tax review and a sandbox payment reconciliation.

- [ ] **Step 6: Approve pilot separately**

A controlled pilot may start only after all required evidence is reviewed. Public launch and live payments require separate, explicit approvals and supported lawful providers.

---

## Unresolved product decisions

These decisions change externally visible behavior and must be set before the corresponding feature is enabled:

1. Which jurisdiction and customer market will the first RAVENTA pilot serve? This affects contract, tax, privacy, consumer-protection and payment requirements.
2. Which currency is the initial quote and reporting currency? Multi-currency reporting remains disabled until a rate source and accounting method are approved.
3. Who is the adult legally authorized business operator for customer contracts, invoice approval, payment accounts and refunds?
4. What customer support hours and response-time commitments can RAVENTA actually meet?
5. Which named specialists are qualified and available for AI, sales, training and industrial work? No profile may be presented as verified without evidence.
6. What fixed-scope deliverables and revision limits will be offered in the first pilot? No price should be published until cost assumptions and delivery capacity are reviewed.

**Execution boundary:** This plan is not a merge/deployment authorization. Implement each task in its owning repository, in dependency order, with a separate reviewable PR and exact-SHA verification.
