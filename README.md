# PCDAV School ERP — discovery and implementation documents

**Prepared:** 4 October 2026  
**Revised:** 14 November 2026 — version 0.8 (approved local parity scope, draft platform specification, cross-platform root commands and verification boundaries)
**Existing portal:** <https://pdav.webanlytic.in/software/login/index>  
**School name displayed by the portal:** P DAV PUBLIC SCHOOL / PDAV PUBLIC SCHOOL  
**Project folder:** repository root

## Start here

Read [PROGRESS.md](PROGRESS.md) for the handoff, [legacy-parity-audit.md](legacy-parity-audit.md) for the 117-route inventory and gaps, and [capability-map.md](capability-map.md) for the approved 19-module boundaries and build order. [SPEC-platform.md](SPEC-platform.md) is **draft, not approved**; review it before its implementation plan. No expanded ERP features have been implemented by this documentation update.

Work only locally with synthetic data. **Never change the existing website.** Parent portals and payment gateways remain excluded; future messaging/integration workflows must be clearly labelled **simulated/not delivered**, with no real provider, payment, device or conferencing calls.

## Local setup

Required: Node.js `22.23.3` and PostgreSQL. The repository includes `.nvmrc`, a Dockerfile, and a full local Docker Compose stack.

With Docker:

```bash
make install
docker compose up --build
```

Without Docker, install from the three lockfiles at the repository root:

```powershell
npm ci
npm ci --prefix backend
npm ci --prefix frontend
if (-not (Test-Path backend/.env)) { Copy-Item backend/.env.example backend/.env }
if (-not (Test-Path frontend/.env.local)) { Copy-Item frontend/.env.example frontend/.env.local }
```

Keep existing environment files unchanged. For a new local setup, choose a private seed password of at least 12 characters in the ignored `backend/.env`; the example password is only a placeholder. Start PostgreSQL in a separate terminal with `npm --prefix backend run db:local` (or `docker compose up -d db`), then apply migrations and seed only the intended local demo database:

```powershell
npm --prefix backend run db:migrate
npm --prefix backend run db:seed -- --demo
npm run dev
```

Do not reseed an already prepared demo just to start it. `npm run dev` starts both applications via the root development dependency; `npm run dev:backend` and `npm run dev:frontend` start them separately. `npm run install:all` is an optional convenience using `npm install` for the two applications; use the `npm ci` commands above for lockfile-reproducible installation.

Useful checks from the repository root:

```bash
make build
make migrate
```

Without Make, use `npm run build` and `npm --prefix backend run db:migrate`. Both `make test` and root `npm test` run database-backed backend tests using `DATABASE_URL`; they are **not safe against the seeded demo**. First provision an owned, fresh disposable local database/schema and set its URL explicitly. The guarded test procedure and verification requirements are in [SPEC-platform.md](SPEC-platform.md). Never point these commands at production.

## Implementation status

Levels 1–4, transport/store operational management, and the academic lifecycle workflows are implemented in separate application folders:

- `backend/` — NestJS API, Prisma migrations, and PostgreSQL persistence.
- `frontend/` — Next.js/React staff application.
- `PROGRESS.md` — resume instructions, completed work, remaining work, and the next milestone.
- `backend/README.md` and `frontend/README.md` — application-specific local setup, features, tests, and deployment notes.
- `DEPLOYMENT.md` — beginner-friendly Render deployment and synthetic-data verification steps.

The academic lifecycle workspace includes Teacher attendance, Admin/Superadmin attendance-correction review, Teacher Promote/Retain decisions, and Admin/Superadmin next-session promotion execution.

Run the local applications with:

```bash
npm --prefix backend run start:dev
npm --prefix frontend run dev
```

The development API starts on `http://localhost:4000`; the frontend starts on `http://localhost:3000`. Start PostgreSQL with `docker compose up -d db` or `npm --prefix backend run db:local`, then run the seed described in `backend/README.md`. See `backend/.env.example`, `frontend/.env.example`, `PROGRESS.md`, and `DEPLOYMENT.md` for local and Render workflows.

## Current management status

The existing synthetic prototype includes:

- Admissions, enrollment, student registry, Student 360, users, academic setup, and audit history.
- Fee heads, versioned fee plans, assessment previews, outstanding balances, and student credit rules.
- Hostel/transport service charges plus a separate Transport Management workspace for routes, vehicles, drivers, student allocation, capacity, and reports.
- A Store Management workspace for groups, clusters, vendors, products, stock receipts, inventory, student issues, cancellations, and open balances.
- Fee-counter collection, receipt register, cashier, finance-request, policy, reports, and statement workspaces: partial payments, overpayment credit, selectable manual Cash/UPI/Bank transfer/Cheque methods, selected fee/store settlement, immutable receipt snapshots, Accountant requests/Admin decisions, deposits/handovers/expenses, balanced journal, current-status PDF jobs, and cashier reconciliation. No payment gateway or bank API is used.
- Student lifecycle and operations: withdrawal/strike-off, transfer/readmission, append-only lifecycle history, synthetic CSV previews/imports for students/transport/store masters and opening stock, enrollment/admission reports, and store operational reports.

**The synthetic prototype is not production-approved.** The previously recorded Render deployment was not changed or reverified during the November audit. Production policy sign-off, printer/font approval, private object storage, backup/recovery, live migration, school UAT and certificate samples remain. Fee-counter methods are manually recorded; there is no payment gateway or bank integration. Do not use the demo build to collect real money. See `PROGRESS.md` for the verification boundary and `DEPLOYMENT.md` for the separate Render procedure.

Historical verification recorded on 30 October 2026: 82 backend tests across nine suites passed, with backend/frontend builds, frontend TypeScript, Prisma validation, 17 reviewed migrations, and Priority 0 Technical Package implemented (Devanagari TrueType font embedding in PDFKit, rate-limiting session pruning, and Family index cleanup). **Application builds/tests were not rerun during this November documentation audit.** Source inventory confirms 17 migrations; the route/evidence/dependency/link checks are documentation checks, not behavioral-parity proof. Standalone lint is unconfigured; physical-printer, school UAT, certificate sample provision and production recovery checks remain open. Exact commands and test limitations are in `PROGRESS.md`.

| Document | Purpose |
|---|---|
| [PROGRESS.md](PROGRESS.md) | Current handoff, approved decisions, historical verification and next review gate. |
| [legacy-parity-audit.md](legacy-parity-audit.md) | Complete November route-to-local gap matrix, safety boundary and unavailable evidence. |
| [capability-map.md](capability-map.md) | Approved initiative scope, logical modules, dependencies and ten-layer build order. |
| [SPEC-platform.md](SPEC-platform.md) | Draft first-module requirements and acceptance gates; not an implementation approval. |
| [feature-audit.md](feature-audit.md) | Existing modules, options, workflows, evidence sources, observed problems, and coverage limitations. |
| [reference-data.md](reference-data.md) | Observed class-wise fees, sessions, dropdown options, student fields, payment fields, and certificate fields. |
| [prd.md](prd.md) | Product requirements: what the improved ERP must do, priorities, business rules, and acceptance criteria. |
| [trd.md](trd.md) | Technical requirements: architecture, database, financial integrity, APIs, migration, operations, and testing. |
| [design.md](design.md) | Information architecture, screen specifications, user journeys, wireframes, components, and print design. |
| [roadmap.md](roadmap.md) | Implementation sequence, school decisions needed, milestones, first-week work, and go-live procedure. |
| [school-review-report.md](school-review-report.md) | Plain-language school-department summary, cross-check results, required changes, technology explanation, approval checklist, and roadmap. |
| [PCDAV_school_ERP_school_review_report.docx](PCDAV_school_ERP_school_review_report.docx) | Word edition of the revised school review report. |

**Current reading order:** progress → November parity audit → capability map → PRD/design/TRD → draft platform specification. The October audit, reference data, roadmap and management reports remain historical where the approved November scope supersedes earlier deferrals; they are not newly verified school policy or regenerated reports.

## Important conclusions

1. The existing system has much more than fees: admissions, student records, concessions, fines, hostel, transport, certificates, store, finance, attendance, exams, communication, and school administration.
2. The replacement starts as a **single-school system with one Superadmin** and four main account categories: **Superadmin, Admin, Accountant, and Teacher**. Permissions are hierarchical but enforced at the API and data-scope level.
3. The first release should make **admission → enrollment → billing → collection → receipt → reporting → attendance → promotion/withdrawal** reliable. Hostel fees, transport management, store operations and the synthetic Level 4 finance controls are available for review; payment policy and live migration still require approval.
4. **Admission charges and annual charges are distinct.** The visible fee matrix groups Registration Fee and Admission Charge under **NEW STUDENT**, and Annual Maintenance Fee and Examination Fee under **HALF YEARLY/YEARLY**. Confirm the actual assessment schedule before implementing it.
5. **Admission number is the main school-facing student identifier.** It is unique within the school, used for search and financial operations, and is never reused.
6. Partial payments leave an outstanding balance for the student. Extra payments create student credit that is automatically applied to the student's oldest eligible future fee; credit and outstanding amounts remain separate and auditable.
7. School leaving should preserve the student's identity, prior enrollments, receipts, and ledger. Use dated withdrawal/struck-off states and a leaving-certificate workflow.
8. A new class/session must create a new enrollment, with an explicit fee-plan assignment. It must not overwrite the previous year's class or receipts.
9. Several visible features could not be fully verified without executing business actions. The audit names these explicitly; proposed behavior is not presented as proven legacy behavior.
10. **Internal staff ledger only:** No payment gateway or parent online portal is needed; the website functions strictly as an internal ledger for maintaining all student fee and operational records by school accountants and collection staff.
11. **Student certificates and communications:** TC/SLC and other student documents are included in the approved local initiative but remain unimplemented and template-gated; fee payment receipts already exist. Communications are also in scope, but only synthetic, explicitly simulated/not-delivered outcomes are authorized.

## Confirmed role model

This is the target authority model. The current synthetic build supports collection, academic lifecycle workflows, imports and Admin financial decisions; certificates remain deferred until current-ERP samples are provided.

- **Superadmin:** one initial platform/school Superadmin with full operational access. Creates, deactivates, resets, and manages Admin, Accountant and Teacher accounts. The workflow never creates or promotes another Superadmin.
- **Admin:** may create Admin, Accountant, and Teacher accounts; may manage and deactivate Accountant/Teacher accounts; oversees school operations, fee plans, users, attendance approvals, promotion, and school finance. Only Superadmin may manage an existing Admin account, including reset, demotion or deactivation.
- **Accountant:** controls fee accounting, collections, receipts, balances, credits, refunds/reversal requests, and reconciliation. Exceptional changes notify/request Admin approval. Full income/expense school-finance controls are Admin-only.
- **Teacher:** sees assigned classroom data, marks day-wise attendance, submits attendance corrections for Admin approval, and makes the final Promote/Retain decision for students in the assigned classroom. A teacher may have no class-teacher assignment or one active class-teacher assignment per academic session.

## Render deployment decision

The demo deployment is a Render-hosted frontend Web Service, NestJS API Web Service, and Render PostgreSQL database. The PDF worker is currently bounded inside the API for the small synthetic demo; a production deployment should separate durable workers and use private object storage. A `/health` endpoint will be configured as Render's health check so Render can detect unhealthy instances and restart/stop routing to them. An external uptime monitor can periodically request the endpoint, but it does not replace production hosting, database backups, or payment retry-safety. Free Render services are suitable only for development/demo use; production should use an always-on paid API/worker and a paid PostgreSQL plan with recovery. Follow [DEPLOYMENT.md](DEPLOYMENT.md) rather than copying secrets into the repository.

## Original legacy audit method and scope

- The initial legacy audit used an empty project folder for documentation only. Subsequent application development and synthetic local tests are separate from this read-only legacy review.
- Authenticated HTML, form definitions, navigation links, configuration values, and inline JavaScript were inspected. Site JavaScript was not executed.
- Network actions were login requests, view-page GETs, and one standard read-only student-search POST used by the Collect Fee page.
- No admission/payment submission, student update, strike-off, restoration, promotion, fee/configuration save, message send, receipt issuance/reprint, or certificate generation action was submitted. School/session switch actions were not used.
- Normal authentication and access may create server-side sessions/access logs; this review did not intentionally change school business data or configuration. There is no database-level before/after verification.
- Credentials, session cookies, raw student records, and live student identifiers are not included in this documentation pack. Temporary authenticated source material was used only for inspection and removed after document validation.
- This is a **read-only requirements audit**, not a database export, execution test, or pixel-level browser/accessibility audit. All workflow completion checks belong on an isolated staging copy.

## Document status

Version `0.8` — approved complete observed local scope and module boundaries are recorded, but expanded implementation and full parity remain pending. Original audit evidence and observed rates remain historical, not approved configuration. The platform specification, school financial rules, official templates, printer/UAT and production recovery remain separate approval gates. `/health`, receipt font support and Family index cleanup already exist; do not reimplement them from older notes.

**Next application action:** review `SPEC-platform.md`, then prepare its plan only after approval. The requested repository commit/push does not approve this draft or authorize implementation, deployment, real integrations or changes to the existing website.
