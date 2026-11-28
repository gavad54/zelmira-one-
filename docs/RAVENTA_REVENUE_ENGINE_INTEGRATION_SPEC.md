# RAVENTA Revenue Engine — Product and Integration Specification

**Status:** Approved design baseline; implementation not yet verified  
**Date:** 2026-11-28  
**Parent platform:** VAYRO  
**Scope:** RAVENTA business capabilities integrated into the five existing VAYRO applications  
**Release posture:** Design approved; implementation, customer onboarding, payment activation and revenue generation remain unverified and disabled until their respective gates pass.

## 1. Executive decision and non-negotiable boundaries

RAVENTA remains an independently managed business identity. Only its capabilities are integrated into VAYRO's five existing applications. RAVENTA is **not** a sixth VAYRO application, is not renamed as a VAYRO product, and does not acquire ownership of the five applications.

The five application boundaries remain:

1. **DANA** — independent command center, analysis, controlled orchestration and management reporting.
2. **ARIA** — AI-enabled business services, service catalogue, expert network, knowledge and opportunity discovery. No accounting, finance ledger or ERP.
3. **ARIANA** — accounting, finance, tax, budgeting and ERP; sole owner of financial records and accounting truth.
4. **LEADORA** — CRM, lead management, sales pipeline, quotations, customer follow-up and commercial project operations.
5. **ARMIN MARKET** — marketplace discovery, service listings, provider profiles, customer requests and marketplace order matching.

The seven RAVENTA operating units are preserved as business capabilities, not separate VAYRO apps:

- RAVENTA CORE
- RAVENTA INTELLIGENCE
- RAVENTA GROWTH
- RAVENTA ACADEMY
- RAVENTA NETWORK
- RAVENTA VENTURES
- RAVENTA INDUSTRY

The four initial commercial offers are:

- RAVENTA AI AUDIT
- RAVENTA SALES ENGINE
- RAVENTA ACADEMY PRO
- RAVENTA INDUSTRY SOLUTIONS

No existing ARIA legacy module, product boundary, API contract, data history or VAYRO capability may be deleted to make room for RAVENTA. The seven historic ARIA modules (ARVAND, CHARSU, GANJINEH, NEGAH, SEPEHR, NAMA and PAYAM) remain preserved under the approved architecture.

## 2. Business model and commercial sequence

RAVENTA starts as a service-led hybrid business and moves toward a marketplace and software-enabled operating model only after customer demand and delivery economics are evidenced.

### 2.1 Revenue streams

1. Fixed-scope assessment fees.
2. Project design and implementation fees.
3. Managed-operation and support retainers.
4. Training and workshop fees.
5. Marketplace service commissions on completed, eligible transactions.
6. Commercialization and venture project fees, where scope and risk are documented.
7. Industrial process assessment and project-management fees.

A revenue record is not considered realized merely because a lead exists, a quote was sent, a proposal was accepted, an invoice was issued or a contract was signed. Recognized cash receipts and accounting treatment must be recorded by ARIANA under the applicable accounting policy. Outstanding receivables remain receivables, not collected cash.

### 2.2 Zero-budget launch policy

The initial operating plan must not require paid ads, a dedicated office, fixed payroll, a custom RAVENTA app, paid AI subscriptions or paid infrastructure.

Use existing, approved, no-cost channels and manual workflows where safe. Before adopting any external service, record its free-tier limits, data handling, export options, account ownership and upgrade cost. Do not make customer data public or upload confidential customer materials to consumer tools without permission and an approved privacy basis.

A zero-budget constraint does not justify bypassing security, legal, tax, privacy, customer-consent or payment controls.

### 2.3 Pricing model

Do not hard-code invented market prices. Each offer must use a quote worksheet containing:

- discovery and analysis hours;
- delivery hours by role;
- external specialist cost;
- approved software or infrastructure cost;
- travel or other direct cost, if applicable;
- contingency and revision allowance;
- tax and payment costs as applicable;
- target gross margin;
- payment milestones and acceptance criteria.

Minimum quote formula:

`Quote = DirectCosts + DeliveryLabour + ApprovedOverheads + RiskAllowance + TargetMargin + ApplicableTaxes`

The quote must state currency, validity period, scope, exclusions, assumptions, deliverables, customer dependencies, revision limits, schedule, cancellation/refund terms and acceptance criteria. Prices require human approval before being sent.

## 3. Product and capability mapping

| RAVENTA capability | Primary VAYRO app | Supporting apps | System-of-record responsibility |
|---|---|---|---|
| CORE: operating dashboard, goals, work queue, governance | DANA | LEADORA, ARIANA | DANA owns orchestration metadata; source apps own their records |
| INTELLIGENCE: AI assessment, analysis, recommendations | ARIA | DANA | ARIA owns service artefacts; DANA owns approved orchestration/audit metadata |
| GROWTH: lead acquisition, sales, conversion, retention | LEADORA | DANA, ARIA | LEADORA owns CRM and commercial pipeline |
| ACADEMY: learning paths, courses, workshops, completion | ARIA | LEADORA, ARMIN MARKET | ARIA owns learning content/progress; LEADORA owns B2B opportunity |
| NETWORK: expert profiles, vetting, availability, matching | ARMIN MARKET | ARIA, LEADORA | ARMIN MARKET owns provider/listing and matching records |
| VENTURES: opportunity screening, business cases, commercialization workflow | DANA | ARIA, LEADORA, ARIANA | DANA owns decision workflow; ARIANA owns financial records |
| INDUSTRY: industrial assessment and delivery coordination | ARIA | LEADORA, ARMIN MARKET, ARIANA, DANA | ARIA owns assessment/service artefacts; LEADORA owns customer/project sales workflow |
| AI AUDIT offer | ARIA | DANA, LEADORA, ARIANA | ARIA service case; LEADORA customer opportunity; ARIANA finance |
| SALES ENGINE offer | LEADORA | DANA, ARIA, ARIANA | LEADORA delivery/commercial workflow; ARIANA finance |
| ACADEMY PRO offer | ARIA | LEADORA, ARMIN MARKET, ARIANA | ARIA learning/order artefacts; ARIANA finance |
| INDUSTRY SOLUTIONS offer | ARIA | LEADORA, ARMIN MARKET, ARIANA, DANA | ARIA service case; LEADORA project/commercial workflow; ARIANA finance |

Supporting apps may consume versioned APIs/events; they must not duplicate or silently become owners of another app's source-of-truth records.

## 4. Offer definitions and acceptance

### 4.1 RAVENTA AI AUDIT

**Ideal customer:** A small or medium business with a repeatable administrative, sales, support or operational process.

**Customer problem:** Unclear process costs, repetitive manual work, poor information flow or uncertainty about where AI is useful.

**Deliverables:**
- structured discovery interview;
- process map and problem statement;
- current-state pain-point register;
- prioritized AI/use-automation opportunities;
- feasibility, data-readiness and risk assessment;
- proposed target workflow;
- phased implementation roadmap;
- estimated effort/cost ranges with assumptions;
- human-reviewed final report and handover session.

**Exclusions:** Guaranteed savings, guaranteed revenue uplift, autonomous changes to customer systems, legal/tax advice, or processing sensitive customer data without explicit authorization.

**Acceptance:** Deliverables listed in the approved statement of work are provided; customer feedback and any agreed corrections are recorded.

**Revenue:** Fixed assessment fee; separately scoped implementation and support.

### 4.2 RAVENTA SALES ENGINE

**Ideal customer:** A business with an existing offer but inconsistent lead handling or follow-up.

**Deliverables:**
- target-customer and qualification definition;
- sales-stage design;
- lead intake and ownership rules;
- CRM configuration using LEADORA capabilities;
- follow-up templates and service-level rules;
- quotation and proposal workflow;
- basic sales dashboard;
- staff training and handover;
- measured pilot review.

**Exclusions:** Guaranteed sales, unsolicited bulk messaging, purchased contact lists without lawful basis, fabricated testimonials, deceptive scarcity or unapproved claims.

**Acceptance:** A representative lead can be captured, assigned, qualified, followed up, quoted, won/lost and reported with an audit trail.

**Revenue:** Setup fee plus optional monthly managed support.

### 4.3 RAVENTA ACADEMY PRO

**Ideal customer:** Business owners, teams and learners seeking practical capability in AI literacy, customer discovery, sales operations or project management.

**Deliverables:**
- stated learning outcomes;
- level and prerequisites;
- lesson plan and exercises;
- original learning materials;
- practice task and evaluation rubric;
- attendance/completion record where appropriate;
- feedback and improvement report.

**Exclusions:** Unaccredited qualification claims, guaranteed employment/income, or representing generated material as independently verified research.

**Acceptance:** The agreed sessions/materials are delivered and completion/feedback records are available.

**Revenue:** Per-seat course, private workshop or organizational training package.

### 4.4 RAVENTA INDUSTRY SOLUTIONS

**Ideal customer:** An industrial or commercial operator with a clearly defined process, quality, logistics, maintenance-planning or information-flow problem.

**Deliverables:**
- discovery and site/process context (only with permission);
- problem and constraint definition;
- process/current-state map;
- feasibility and risk register;
- solution options and trade-offs;
- implementation plan, milestones and responsibilities;
- specialist coordination;
- acceptance test and handover report.

**Exclusions:** Engineering certification, safety-critical design sign-off, regulated professional services or physical work unless delivered by appropriately qualified and authorized professionals.

**Acceptance:** Agreed documents and project milestones are delivered and approved by the customer's authorized representative.

**Revenue:** Assessment fee, project-management fee, implementation coordination fee and optional support retainer.

## 5. End-to-end revenue lifecycle

The system must implement the following explicit states. State transitions must be auditable and validated server-side.

1. `NEW_LEAD`
2. `CONTACTED`
3. `DISCOVERY_SCHEDULED`
4. `QUALIFIED` or `DISQUALIFIED`
5. `NEEDS_ASSESSED`
6. `PROPOSAL_DRAFT`
7. `PROPOSAL_APPROVED`
8. `PROPOSAL_SENT`
9. `NEGOTIATION`
10. `ACCEPTED_PENDING_AGREEMENT`
11. `AGREEMENT_APPROVED`
12. `ORDER_CONFIRMED`
13. `DELIVERY_IN_PROGRESS`
14. `CUSTOMER_REVIEW`
15. `ACCEPTED`
16. `INVOICE_PENDING`
17. `PARTIALLY_PAID` / `PAID` / `OVERDUE`
18. `SUPPORT_ACTIVE` / `CLOSED`
19. `CANCELLED` / `REFUNDED` where applicable.

A stage may not be skipped without an explicitly authorized transition reason. Payment status is not inferred from proposal or order status. Delivery acceptance and payment are separate events.

### 5.1 Required workflow

- Capture consented lead source and customer contact details in LEADORA.
- Deduplicate and assign the lead.
- Record discovery, customer need and qualification.
- Select a RAVENTA offer and create a scope/quote draft.
- Require human review of price, claims, scope, risks and legal terms.
- Have an authorized adult/legal operator approve binding terms where required.
- Create an order/project only after required approvals.
- Match specialists through ARMIN MARKET only after qualification and authorization.
- Track delivery tasks and milestones.
- Capture evidence of delivery and customer acceptance.
- Send approved billing data to ARIANA; do not create or edit accounting ledger entries in DANA, ARIA, LEADORA or ARMIN MARKET.
- Reconcile receipts, refunds and outstanding balances in ARIANA.
- Use DANA for aggregate operational reporting with role-appropriate access.

## 6. Core data entities

These are logical entities; final physical schemas must be reconciled with each application's existing schema before migrations are proposed.

- `BusinessWorkspace`: RAVENTA workspace identifier, display name, status, locale and configuration. This is an application-level workspace, not a declaration of legal incorporation.
- `Offer`: offer key, version, description, eligibility, deliverables, exclusions and status.
- `Lead`: source, consent, contact reference, owner, stage and timestamps.
- `DiscoveryRecord`: need, constraints, qualification outcome and approved notes.
- `Proposal`: version, scope, assumptions, quote worksheet, validity, approvals and status.
- `AgreementReference`: external/legal agreement reference, approval status, signer role and dates; avoid storing unnecessary sensitive identity data.
- `Order`: offer, accepted scope, milestones, owner, status and customer reference.
- `Project`: tasks, dependencies, milestones, risks, specialists and acceptance criteria.
- `ExpertProfile`: skills, evidence, availability, verification state and consent.
- `ExpertAssignment`: project, scope, rate/fee approval, access window and status.
- `LearningProduct`: course/workshop, version, outcomes, schedule and price.
- `LearningEnrollment`: learner reference, consent, progress and completion.
- `DeliveryEvidence`: deliverable reference, checksum or version, submitter and acceptance state.
- `SupportCase`: issue, severity, owner, SLA, status and resolution.
- `FinancialReference`: ARIANA-owned invoice/payment/refund/ledger references only; no shadow ledger.
- `AuditEvent`: actor, role, action, resource, timestamp, correlation ID and outcome.

Data ownership and retention must be defined for every entity. Avoid copying personal or financial data between apps when a reference and scoped API response are sufficient.

## 7. API and event integration contract

All APIs must be versioned, authenticated service-to-service, tenant/workspace scoped, idempotent where commands may be retried, and logged with correlation IDs. Exact routes must be aligned with the existing codebase before implementation.

Proposed logical commands:
- `POST /v1/raventa/leads` — create lead in LEADORA.
- `POST /v1/raventa/discoveries` — record a discovery outcome in the owning service.
- `POST /v1/raventa/proposals` — create a draft proposal; cannot send or approve it.
- `POST /v1/raventa/proposals/{id}/approve` — human approval with role and audit checks.
- `POST /v1/raventa/orders` — create order from an approved accepted proposal.
- `POST /v1/raventa/projects/{id}/milestones` — record delivery milestone.
- `POST /v1/raventa/deliveries/{id}/acceptance` — record customer acceptance/rejection.
- `POST /v1/raventa/experts/match` — request eligible expert matches from ARMIN MARKET.
- `POST /v1/raventa/finance/invoice-request` — submit a billing request to ARIANA; ARIANA decides whether/how to create its financial records.
- `GET /v1/raventa/management/summary` — role-filtered aggregate read model; no cross-app raw table access.

Proposed domain events:
- `raventa.lead.created.v1`
- `raventa.lead.qualified.v1`
- `raventa.discovery.completed.v1`
- `raventa.proposal.approved.v1`
- `raventa.proposal.accepted.v1`
- `raventa.order.confirmed.v1`
- `raventa.project.milestone.completed.v1`
- `raventa.delivery.submitted.v1`
- `raventa.delivery.accepted.v1`
- `raventa.expert.assigned.v1`
- `raventa.invoice.requested.v1`
- `raventa.payment.reconciled.v1` (published by ARIANA only)
- `raventa.refund.reconciled.v1` (published by ARIANA only)
- `raventa.support.opened.v1`
- `raventa.support.closed.v1`

Events must include event ID, schema version, occurred-at timestamp, producer, workspace/tenant scope, aggregate ID, correlation ID and minimal payload. Consumers must be idempotent. Financial events must originate from ARIANA; no other app may claim a payment succeeded.

## 8. Roles and approval controls

Minimum roles (map to the existing identity/authorization model; do not create a bypass role):

- Workspace owner/operator
- Sales operator
- Service/project manager
- Specialist/provider
- Trainer/content manager
- Finance reviewer (ARIANA)
- Customer contact
- Platform administrator (restricted platform-level duties only)

Controls:
- Sales staff may draft quotes but cannot approve their own high-risk exceptions.
- Specialists see only assigned project information and only for the approved access window.
- Customers see only their own proposals, orders, deliverables and support cases.
- Finance data is accessed through ARIANA permissions.
- DANA can orchestrate only allowlisted operations and cannot bypass source-app authorization.
- AI output is a draft until a human reviews it.
- External messages, publication, contract acceptance, payments, refunds and other consequential actions require explicit human approval.
- Privileged actions require MFA and immutable audit events where supported.

## 9. AI operating policy

AI may assist with discovery summaries, process maps, draft reports, offer matching, proposal drafts, lesson drafts, project risk summaries and management analysis.

AI must not:
- fabricate customer references, case studies, credentials, testimonials or performance data;
- invent pricing, tax treatment, legal conclusions or guaranteed business outcomes;
- send proposals, bind contracts, publish campaigns, approve experts or initiate payment/refund actions without explicit human authorization;
- access another tenant's data or unapproved private documents;
- represent an unconfigured or mocked provider as live;
- hide uncertainty or missing source evidence.

Each AI artefact must record model/provider identifier when available, prompt/template version, source references, generation time, reviewer, approval status and any material edits. Provider use and cost must be metered before paid AI features are enabled.

## 10. Referral and commission safeguards

At launch, referral rewards are disabled. If later enabled, reward eligibility must be tied to a genuine, completed, eligible end-customer transaction, after the defined refund/chargeback period.

Prohibited design patterns:
- payment merely to join or recruit;
- rewards for recruiting another referrer;
- paid ranks or mandatory starter purchases;
- guaranteed income claims;
- opaque multi-level commissions.

Prefer a transparent one-level referral programme only after jurisdiction-specific legal review. Rates, caps, qualification, reversals, disclosures, tax treatment and payout controls must be explicit. ARIANA owns the accounting records; a referral engine may only submit approved reward obligations for review.

## 11. Management dashboard and KPIs

DANA provides role-filtered aggregate reporting sourced from the owning applications. It must show reporting period, data freshness, source and calculation definition.

Commercial funnel:
- leads created;
- consented and qualified leads;
- discovery completion rate;
- proposals sent;
- proposal acceptance rate;
- orders confirmed;
- average sales cycle;
- loss reasons.

Delivery:
- projects in progress;
- milestone on-time rate;
- delivery acceptance rate;
- rework rate;
- support response and resolution time;
- customer satisfaction response rate and score.

Financial (ARIANA source only):
- invoiced amount;
- collected cash;
- receivables;
- refunds/reversals;
- direct project cost;
- gross margin;
- net result under the selected accounting policy;
- recurring support revenue.

Marketplace/network:
- verified active experts;
- match-to-assignment rate;
- assignment completion;
- dispute/complaint rate;
- provider quality and availability.

No KPI may be shown as zero when its source is unavailable; show `NOT_AVAILABLE` or stale status. Do not aggregate different currencies without a disclosed conversion source, rate date and method.

## 12. Learning path for the RAVENTA operator

The operator can begin without prior specialist expertise, but must not claim professional competence before it is demonstrated. Training is built into the workflow.

1. Customer discovery: ask, listen, restate the problem, distinguish symptoms from needs.
2. Offer design: define audience, deliverables, exclusions and acceptance.
3. Sales fundamentals: qualification, follow-up, ethical proposal writing and objection handling.
4. AI literacy: verify outputs, protect customer data, cite sources and understand model limitations.
5. Project management: scope, tasks, dependencies, risks, milestones and change control.
6. Financial literacy: revenue versus cash, direct cost, gross margin, receivables and refunds.
7. Quality and support: acceptance evidence, issue triage and continuous improvement.

A person without the required professional qualification must not independently deliver regulated legal, accounting, tax, engineering, safety or other licensed services. Engage appropriately qualified professionals and have an authorized adult operator handle binding commercial and financial commitments where required by law.

## 13. Phased delivery and exit criteria

### Phase 0 — Source audit and contracts
- Inventory existing routes, schemas, APIs, events, UI, tests and app ownership.
- Map each capability to its source-of-truth app.
- Identify duplicates, conflicts and missing authorization.
- Produce an implementation crosswalk against this document.
- **Exit:** reviewed capability map; no migrations or live changes.

### Phase 1 — Commercial workflow MVP
- Implement offers, lead intake, qualification, proposal drafts, approvals, orders and project status using existing app foundations.
- Implement role and audit tests.
- **Exit:** end-to-end sandbox workflow from lead to accepted delivery, with no live payment.

### Phase 2 — Expert and Academy workflows
- Implement expert profiles/matching in ARMIN MARKET and learning catalogue/progress in ARIA.
- **Exit:** testable customer/provider/trainer journeys and privacy/authorization tests.

### Phase 3 — Finance and management read models
- Connect billing requests to ARIANA and read-only aggregate KPIs to DANA.
- **Exit:** reconciliation tests prove that ARIANA is the sole financial source of truth and DANA cannot mutate ledger data.

### Phase 4 — Controlled pilot
- Use a small number of consenting pilot customers only after privacy, terms, support, adult operator and jurisdictional checks.
- Keep payment integrations in sandbox until a suitable, lawful, supported provider and account are verified.
- **Exit:** documented delivery evidence, customer acceptance, support outcomes and reconciled financial evidence.

### Phase 5 — Scale and recurring revenue
- Introduce support retainers, repeatable training, marketplace commission or subscriptions only when demand, unit economics, legal review and operational capacity are demonstrated.
- **Exit:** cohort-level retention, margin, complaint, refund and support-capacity evidence.

## 14. Required test matrix

- Cross-tenant read/write/export/delete negative tests for every RAVENTA-owned resource.
- Role-based authorization tests for every command and state transition.
- Proposal versioning and approval audit tests.
- Duplicate lead detection and consent provenance tests.
- Idempotent event delivery and replay tests.
- Out-of-order event and retry handling.
- Order/proposal/acceptance state-machine tests.
- Expert access expiry and revocation tests.
- Customer access to only their own records and deliverables.
- ARIANA invoice/payment/refund reconciliation tests.
- Proof that DANA, ARIA, LEADORA and ARMIN MARKET cannot directly mutate ARIANA ledger records.
- AI prompt injection, data leakage, ungrounded claims and human-approval tests.
- Accessibility, Persian RTL, English LTR, mobile usability and localization tests.
- Backup/restore and audit-log retention tests for every production data store.

All test evidence must identify the exact commit SHA and environment. Unit tests or mocks alone do not establish a working commercial workflow.

## 15. Release and operational gates

The following remain disabled until evidence and separate authorization exist:
- live payment collection or payout;
- customer production onboarding;
- public claims that a service is available;
- automated external messages or campaign publication;
- referral rewards or commissions;
- paid AI/provider usage;
- production database migrations;
- production deployment or public release.

Before a controlled commercial pilot:
- privacy notice, customer terms, cancellation/refund and complaint process;
- jurisdiction-specific legal, tax and licensing review;
- adult authorized business operator for contracts and financial actions where required;
- data processing and retention review;
- verified backup and restore;
- security and tenant-isolation tests;
- real-device/mobile UAT where applicable;
- support and incident-response owner;
- customer-approved scope and acceptance criteria.

## 16. Implementation status record

At the time this specification is authored:
- This document is an approved design baseline.
- The five-app integration is not yet implemented by this document.
- No RAVENTA live customer, paid order, collected revenue, active subscription or commission is evidenced here.
- No production migration, deployment, payment activation or customer onboarding is authorized by this specification.
- Existing application capabilities must be audited before code changes; do not infer implementation from catalogue entries or prior design documents.

**Definition of done:** RAVENTA capabilities are available through the correct five app boundaries, the complete lead-to-delivery workflow passes exact-SHA integration and authorization tests, ARIANA is the sole financial source of truth, DANA reports grounded data, and a controlled pilot demonstrates customer acceptance and reconciled real receipts before any claim of revenue readiness.


## 17. Repository reality audit — 2026-11-28

This section records the repositories found during the first implementation audit. It prevents the design from being mistaken for a deployed integration and prevents changes being made to empty or placeholder repositories.

| Application | Repository / source location | Main head inspected | Observed source reality | RAVENTA implementation implication |
|---|---|---|---|---|
| DANA | `gavad54/zelmira-one-` (VAYRO monorepo) | Architecture PR #65 head: `d330354613b7b9f9761b675a182216df80d88a6a`; main baseline: `527db3a8051c3eef15c974c43ded4b6e755a75b3` | DANA API routes and prompt-studio foundations exist in the VAYRO source tree. PR #65 aligns the five-app catalog but is still open/unmerged. | Implement DANA reporting/orchestration only after the five-app architecture baseline is accepted. DANA must consume source-app APIs/events; it must not write finance or sales source records. |
| ARIA | `gavad54/aria-android` | `0415e32ecaebcaa71d7d8753963a9eddcfbbeb69` | Current repository contains a Persian RTL web prototype and Android build workflows. Its own README says the complete Android source archive is not imported and Android build/device verification is blocked. Its 639-module runtime audit reports 0 handlers completing real domain execution and five adapters as interface-only. | Treat AI AUDIT and ACADEMY content as proposed workflows until implemented and tested. Do not treat the 639 registry entries or planned modules as live services. The small `aria-app` repository and empty `aria-app-1293` repository are not substitutes for this active source. |
| ARIANA | `gavad54/ARIANA` (private) | `4f042b0a04a5d855f437fac26078b7c605ae1f81` | Main README says the repository is being initialized from a verified v0.38 standalone bootstrap and directs readers to an incoming engineering branch/PR for full source, migrations, Android assets and tests. Main currently contains only the README. | ARIANA is the required financial system of record, but its current main branch is not enough to implement or verify the RAVENTA finance connector. Inspect and reconcile its incoming PR before writing any finance integration. No ledger logic may be copied into another app. |
| LEADORA | `gavad54/LEADORA` | `7bfebf39766cc5fbdf135489eb0d6127f6ae4e2c` | Separate FastAPI/Python + SQLite application with its own Android wrapper and substantial sales/distribution/finance code. Its integration-boundary decision explicitly prohibits shared database, Prisma models, SQL access or shared sessions with VAYRO. | Reuse LEADORA-owned CRM/sales workflows through a separately versioned, consented API only. The VAYRO integration must not import LEADORA tables or share its SQLite file. |
| ARMIN MARKET | `gavad54/Armin_market` | `79176682f8daedb7a5f9ea8d55ec349f5aea9fc5` | Kotlin/Jetpack Compose Android starter. README says current app has sample local search and a mock navigation bar; no production backend, accounts, database, seller management, orders or payments are connected. | Expert listings/matching required by RAVENTA need a real server/API, ownership and moderation controls before any live marketplace workflow. Do not route real orders or commissions into the current Android shell. |

### 17.1 Mandatory dependency order

1. Review and accept the five-app VAYRO architecture PR #65; it is currently open and unmerged. Do not build RAVENTA capabilities against the superseded eleven-product assumptions.
2. Audit the actual ARIANA incoming engineering branch/PR and confirm its schema, financial invariants, authorization, tests and current merge base.
3. Complete an API/security capability audit of ARIA, LEADORA and ARMIN MARKET. Record exact endpoint, auth mechanism, data owner, status, tests and gaps for every proposed connector.
4. Establish a versioned cross-app integration contract and service identity design. No shared database, human session reuse or broad service credential.
5. Implement the first end-to-end lead → discovery → proposal → approved order → delivery acceptance flow using sandbox/test data.
6. Add the ARIANA billing-request adapter only after ARIANA's source branch and financial API are independently verified.
7. Add DANA aggregate reporting after each source system exposes verified, permission-filtered data.
8. Run exact-SHA unit, integration, negative-authorization, tenant-isolation, idempotency, event-replay and RTL/mobile acceptance tests.

### 17.2 Current hard blockers

- The architecture PR #65 has not merged, so the five-app architecture is not yet the canonical main-branch implementation.
- No standalone DANA repository was found in the connected GitHub account; DANA currently appears in the VAYRO monorepo.
- ARIANA main is README-only at the inspected head; its incoming full-source PR must be identified and audited.
- ARIA runtime capability execution is not demonstrated by its registry; the latest inspected runtime audit reports zero completed domain handlers.
- ARMIN MARKET is an Android shell without a connected commercial backend.
- The five apps do not yet have a verified, shared RAVENTA service-to-service integration layer.
- No real RAVENTA customer, paid order, receipt, refund, commission or support-retainer evidence was found in this audit.

These blockers mean the correct next deliverable is a repository-specific implementation plan and contract/test matrix, not a claim that the revenue engine is live. Each implementation PR must target the correct app repository and preserve that app's independent database, deployment, identity and release gates.
