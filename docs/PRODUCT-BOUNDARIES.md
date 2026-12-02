# Product boundaries — independent applications baseline

**Status:** Owner-directed target architecture; implementation must be evidenced per product.
**Supersedes:** Any earlier document that classifies VAYRO as a mother application or DANA as an internal command-center capability.

## 1. Product architecture

There are exactly eleven target applications. Every application is a first-class, independently owned product. There is no VAYRO mother application, no mandatory central application, and no DANA application or shared DANA command center.

| Product | Domain | Non-negotiable boundary |
|---|---|---|
| ARVAND | International trade, import/export and logistics | Independent product and revenue domain |
| CHARSU | Marketplace and commerce network | Independent marketplace; no shared product database |
| GANJINEH | Digital stores and e-commerce | Independent storefront and commerce domain |
| NEGAH | Creative studio and digital production | Independent creative-production domain |
| SEPEHR | Cloud and digital infrastructure | Privileged infrastructure controls remain isolated |
| NAMA | Website, landing-page and page builder | Independent publishing/site domain |
| PAYAM | Marketing, CRM and customer growth | Consent-aware campaigns; referral rewards require verified sales |
| LEADORA | Distribution, sales, inventory and commercial operations | Not the accounting/ERP system of record |
| ARIANA | Accounting, finance, tax and ERP | Sole product boundary for accounting, finance-ledger, tax and ERP |
| ARIA | Social, communications, services and listings | No accounting, finance-ledger or ERP modules |
| ARMIN MARKET | Buyer requests, supplier quotations and sourcing | Independent marketplace; does not assume custody of buyer/supplier payments |

## 2. Required independence — applies to all eleven products

Each product must own and operate its own:
- source repository and development/release lifecycle;
- runtime, deployment configuration, domain and health monitoring;
- database, storage, backup and restore evidence;
- identity, authentication, sessions, authorization and tenant isolation;
- API surface, versioned contracts and integration credentials;
- owner profile, owner administration/control center and audit trail;
- AI assistant/control capability scoped only to that product, with explicit human approval for consequential actions;
- commercial catalog, licensing, billing and revenue records where applicable;
- tests, security evidence, release gates and rollback procedure.

A shared visual style, optional interoperability standard or documented API does not create shared ownership or central control. Cross-product communication is opt-in and must use reviewed, versioned APIs/events, scoped service identities, idempotency, correlation IDs and audit logging. No product may directly query or mutate another product's private database.

## 3. Removed architecture elements

- **VAYRO is not an application, parent product, runtime, identity provider, database owner or mandatory control plane in the target architecture.**
- **DANA is not an application, product, embedded command center or mandatory orchestration service.** No product may depend on DANA to operate.
- References to VAYRO and DANA in existing source code, repositories, deployment resources, database schemas, docs and historical records are legacy inventory only until individually audited. This decision does not authorize destructive deletion of repositories, data, services, secrets, volumes or historical artifacts.
- The repository `gavad54/zelmira-one-` is retained as a historical engineering source during transition. Its existence does not make VAYRO a target product. No production service or data is to be deleted as part of this documentation change.

## 4. Preservation and migration rules

- Preserve all existing code, product capabilities, IDs, contracts, archives and customer data until an item-by-item inventory and explicit owner-approved disposition exists.
- Do not silently merge, rename, reduce, move or delete any capability.
- Any extraction from legacy VAYRO/DANA code into an independent product requires ownership mapping, dependency analysis, data-flow/security review, a reversible migration plan, tests and a product-specific PR.
- Never claim an application is independent or operational based only on a catalog entry, repository name, README, CI pass or static configuration. Require evidence for runtime, isolated data/auth/API/deployment and end-to-end acceptance.
- No production migration, deploy, DNS, secret/access change, payment activation, destructive deletion or paid infrastructure change without the required explicit owner authorization.

## 5. Verified repository inventory (connected GitHub account, 2026-12-02)

The authenticated account listing returned nine repositories. The following four target product repositories were found:

| Product | Repository | Observed main-branch evidence | Status |
|---|---|---|---|
| ARIA | https://github.com/gavad54/aria-android | README describes an early web prototype; Android source archive import and device verification remain incomplete | Repository found; full independence/runtime not proven |
| ARIANA | https://github.com/gavad54/ARIANA | README describes a standalone ERP/accounting repository initialized from a bootstrap | Repository found; full source/runtime not proven |
| LEADORA | https://github.com/gavad54/LEADORA | README describes FastAPI/SQLite app, worker, Docker and CI; deployment still requires live verification | Repository found; independent runtime not re-proven in this audit |
| ARMIN MARKET | https://github.com/gavad54/Armin_market | README describes an initial Android/Kotlin demo; backend, real listings, orders and payments are not connected | Repository found; not a complete marketplace |

No repository matching ARVAND, CHARSU, GANJINEH, NEGAH, SEPEHR, NAMA or PAYAM was returned by either the connected-account repository listing or owner-scoped repository searches. This means **not found in the connected account during this audit**, not proof that no repository exists elsewhere. These seven products remain required independent products and must not be folded into ARIA or another product.

Additional empty/duplicate-looking repositories observed: `aria-app`, `aria-app-1293`, `Armin_market1`, and `zelmira`. They are preserved and require separate ownership/history review; no deletion or consolidation is authorized.

## 6. Completion criteria

A product is marked independently operational only after all of the following are evidenced for its exact release SHA:
1. independently controlled repository and branch/PR;
2. isolated runtime and deployment identity;
3. isolated database/storage and verified backup plus isolated restore;
4. independent authentication, authorization and tenant-isolation tests;
5. API contract and cross-boundary authorization tests;
6. CI, security and dependency checks tied to the exact SHA;
7. end-to-end tests on the deployed candidate and Android/device evidence where applicable;
8. owner UAT, rollback evidence and explicit release approval.

Until then use `NOT FOUND`, `UNVERIFIED`, `PARTIAL` or `BLOCKED`; do not invent percentages or claim operational independence.
