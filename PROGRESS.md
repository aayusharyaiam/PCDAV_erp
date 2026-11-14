# PCDAV ERP implementation progress

**Last updated:** 14 November 2026
**Documentation revision:** 0.8 — complete legacy audit, approved capability scope and first module-specification review
**Repository baseline:** `8b94530`; this parity continuation changes documentation only, not application features
**Current branch:** `main`
**Current milestone:** Full legacy scope/boundaries approved; platform module specification is the next review gate. Existing core workflows remain synthetic-data-only; the previously recorded Render deployment was not modified or reverified in this audit.

## How to resume this project

1. Read this file first.
2. Read `README.md` for the current local commands.
3. Read `prd.md`, `design.md`, and `trd.md` for the approved product and technical contract.
   For the full-parity request, also read `legacy-parity-audit.md` and the approved `capability-map.md`. Review each module specification before implementing its missing slices; retained exclusions and school-policy gates still apply.
4. Run `git log --oneline --decorate -10` and `git status` before changing code.
5. Start the backend before the frontend for a live local flow; the frontend uses same-origin `/api/v1` requests proxied to `API_INTERNAL_URL` (default `http://127.0.0.1:4000`).
6. Use the development credentials in `backend/.env.example` only for local development.

## 14 November 2026 — full legacy-parity discovery

- **Request:** reproduce all features/functions from the existing ERP locally, without making changes to the existing website.
- **Local preparation:** environment configuration, migrations and synthetic seeding succeeded earlier in this continuation. The current migration inventory is **17**, including `20261030120000_family_index_cleanup`. Local sign-in email is `superadmin@pcdav.local`; use the configured local seed password, never legacy credentials.
- **Read-only evidence:** 117 unique sidebar page routes across 16 groups; 108 completed sanitized structures: 97 HTTP 200, 7 HTTP 404, 4 HTTP 500. Three HTTP-200 pages also displayed PHP errors. One fee-dashboard request stalled; eight other routes were withheld for safety/historical timeouts.
- Every captured page reported the guard active. The final captured POST list contained only the authorized login request. No live record/settings edits, collection, approval, promotion, issuance or message sending was submitted. The authenticated browser and remaining isolated-profile Chrome processes were closed after discovery.
- Added [legacy-parity-audit.md](legacy-parity-audit.md), mapping every route to local source coverage/gaps and recording field/report/security/scope differences. Added [capability-map.md](capability-map.md); the user subsequently approved its stable logical modules and acyclic dependency/build order. Cross-referenced both from the historical [feature-audit.md](feature-audit.md).
- **No expanded ERP application features were implemented.** Front office, full demographic/parent masters, concessions/fines, certificates/ID cards, exams, timetables, employees/employee attendance, school-finance vouchers, communications and school-app content remain missing or partial.
- **Source corrections:** Latin/Devanagari receipt-font support and bundled Noto fonts already exist in `backend/src/receipt-pdf.renderer.ts` / `backend/assets/fonts/`. The Family index mapping cleanup and periodic stale-auth cleanup also exist. Do not reimplement them based on older P0 notes; font rendering/printer acceptance and operational verification remain open.
- **Verification boundary:** this is a source/structure and documentation audit. Application builds, integration tests and browser workflows were **not rerun** during it. Historical test totals below are not fresh evidence of complete legacy parity.
- **Audit-document validation:** all 117 routes and 108 captures reconcile with their evidence marks, captured control/table counts and active guards; the 19-module dependency graph is acyclic and its ten build layers cover every module. Local links, 28 referenced source files and the 17-migration inventory checked successfully. The automated sensitive-value scan includes the audit/map/draft specification and added documentation lines. These checks do not verify application behavior or approve the platform specification.
- **Preserved pre-existing work:** `backend/.env.example` was modified, and root `package.json` / `package-lock.json` were untracked before this documentation work. No commits, pushes or deployments occurred during discovery. For the subsequently requested commit/push, the user approved replacing only the example seed password with a placeholder and regenerating only the root lockfile; local `.env`, database and application code remain untouched.
- **Repository housekeeping:** the root/backend/frontend/tools READMEs now explain the current scope, draft review gate and historical verification; root startup and isolated-test guidance are aligned with existing scripts. The user approved removing only the old ignored `frontend/playwright-report/`, `frontend/test-results/` and `frontend/tsconfig.tsbuildinfo`. Dependencies, runnable builds, uploads, private environment files and authored school-review reports are retained.

### Next exact action

The user approved all observed module groups, the proposed boundaries/build order, continued parent-portal/gateway exclusions and simulated local integrations. The user also confirmed Superadmin may create all three non-Superadmin staff roles; existing Admin-account management remains Superadmin-only. `prd.md` and `trd.md` record these decisions without approving production use.

Added [SPEC-platform.md](SPEC-platform.md) as a **draft for review**: school/branding settings, shared masters, bounded access profiles, dynamic shell/search/display context, provider boundaries, commands, local testing and safety gates. Its school-specific usage-tag/header/language questions remain explicit. This is documentation, not an implementation plan or application feature.

Review that specification before its technical plan or implementation. Subsequent modules follow the approved dependency order. Preserve the four-role security and financial rules; use fresh disposable databases/schemas for integration tests, not the seeded demo schema. Obtain isolated staging or redacted school evidence for unavailable transaction behavior. **Never test legacy write workflows on production.**

## Completed and verified

- Documentation baseline committed as `185bfca`.
- Git repository initialized locally.
- Separate `frontend/` and `backend/` application boundaries created.
- PostgreSQL + Prisma schema and migrations committed in `a144dfe`.
- Level 1 backend: authentication, secure cookie sessions, CSRF, four-role hierarchy, one-school scope, users, temporary-password changes, session revocation, school settings, sessions, classes, teacher assignment, audit events, private document storage adapter, and `/health` readiness endpoint.
- Level 2 backend: admission applications, duplicate suggestions, staged decisions, capacity validation, atomic admission-number allocation, retry-safe enrollment, family/guardian/sibling records, enrollment history, Student 360, Teacher classroom scope, and document metadata/uploads.
- Level 1–2 frontend committed in `e904109`: login/password-change, role-aware dashboard shell, users, academic setup, applications, review/enrollment, student registry, Student 360, audit history, responsive UI, and API reconnect state.
- PostgreSQL integration suite covers 76 Level 1–4 and financial-control workflow/security scenarios across seven suites.
- Word report regenerated from `school-review-report.md` at revision 0.5; it now explains the synthetic Level 4 payment/approval/report/PDF/close flow and the unfinished production gates alongside students, fees, transport and store.
- Reproducible Word generation and standard-library package/source-text validation are retained in `tools/`. An earlier report revision was opened with Word COM; the current revision has structural/text validation only, not a fresh visual Word/printer review.
- Level 3 backend: Admin-managed fee heads and versioned fee plans, integer-paise rules, effective dates, monthly/annual/half-yearly/one-time periods, class/entry/category eligibility, assessment previews, idempotent obligation commits, outstanding ledger totals, same-student credit, and dated hostel/transport service assignments.
- Level 3 frontend: fee-plan, student-ledger, and transport/hostel workspaces with role-aware navigation, amount validation, assessment preview, and mobile-safe layouts.
- Level 3 safeguards: invalid periods are rejected; class-specific rules override global rules; annual and one-time rules do not repeat; service assignments retain historical obligations; credit is allocated oldest-outstanding-first; and assessment retries remain idempotent.
- Management feedback was cross-referenced against the authorized live ERP read-only: Transport Mgmt. includes allocation, route/vehicle-driver master records, and route/vehicle/class/month print-list selectors; Store Mgmt. includes groups, products, clusters, vendors, stock/issues, receipts, collections, defaulters, print list, and deleted receipts. No live data was changed.
- Transport management: route and vehicle masters, driver details, dated student allocations, route/vehicle capacity checks, transport reports, and stop-allocation history.
- Store management: group/cluster/vendor/product masters, stock receipts, atomic stock movements, low-stock visibility, student item issues, auditable cancellation/stock restoration, and outstanding student issue/defaulter lists.
- Fee-counter backend: server quotes with selected fee/store targets, atomic/idempotent payment capture, explicit allocation and credit lineage, partial balances, same-student overpayment credit, cash tender/change, selectable manual Cash/UPI/Bank transfer/Cheque methods, configurable demo policy, immutable receipt snapshots, audited reprints, correction requests/Admin decisions, cash deposits/handovers/expenses, balanced journal, statements, dues/collection/journal reports, and cashier close. Legacy electronic-verification and pending-cheque records remain readable for compatibility; new counter captures do not require bank verification.
- Fee-counter frontend: `/fees/collect`, `/receipts`, `/cashier`, `/finance/requests`, `/finance/policy`, `/reports`, and `/statements`, connected to actual API contracts. Store issues settle through selected/automatic payment allocation; stock receipts remain separate inventory records.
- Academic lifecycle: assigned Teachers can submit daily attendance for every active student, submit immutable correction requests, and record final Promote/Retain decisions. Admin/Superadmin can review correction requests and prepare, validate, and execute capacity-checked next-session promotion batches while preserving enrollment history.
- Superadmin account management: Superadmin can provision Admin, Accountant and Teacher accounts, reset/deactivate lower accounts, and cannot create or promote another Superadmin.
- Frontend academic workspace: responsive Attendance, Correction review and Promote/Retain screens with retry-safe writes, loading/error/empty states, keyboard focus states, animations and reduced-motion support.
- Core school operations: Admin/Superadmin withdrawal and strike-off, transfer/readmission, append-only lifecycle history, dry-run/commit CSV imports for students/transport/store data, admissions/enrollment/transport/store reports, and responsive workflow screens.
- Fee-counter collection: Cash, UPI, Bank transfer and Cheque are selectable manual methods. Partial balances, overpayment credit, receipts, cashier totals and ledger history remain server-controlled. No payment gateway or bank API is integrated.
- Receipt PDF jobs run durably inside the API for the small synthetic demo, store private bytes in PostgreSQL, support lease/retry/status/download, and render the current receipt status. Latin/Devanagari support and bundled fonts are present; text outside the supported repertoire or unavailable required fonts still fails closed. Shaping/font/printer acceptance remains open.
- Safety checks include stale quote/policy/selection rejection, concurrent settlement/approval/refund/deposit limits, receipt/journal/PDF rollback, append-only financial history, credit lineage, duplicate electronic-reference prevention, verification evidence, and frozen command/key recovery after ambiguous responses.
- Existing Level 3/transport/store changes were preserved and combined with the academic lifecycle, lifecycle/import, manual-counter and report implementations. Certificates remain deferred pending current ERP samples.

## Historical application verification — not rerun during the November audit

- `backend` TypeScript/NestJS build passes.
- `frontend` Next.js production build passes.
- Earlier Prisma schema validation and migration verification covered the 16-migration deployment path. The current source inventory contains 17 migrations, including the 30 October Family index cleanup; local preparation applied the current migrations, but the historical test run below was not repeated in the November audit.
- `npm test -- --runInBand` passes: 82 tests across nine backend suites, including lifecycle/import/report and manual counter payment coverage.
- `/health` responds with `{ "status": "ok" }` when API and database are ready.
- Frontend and backend production builds pass for the current staging implementation.
- Earlier Level 1–3 browser checks passed for desktop/mobile navigation and the original workspaces. Those six seed-account browser scenarios were not rerun in this recovery session.
- The frontend TypeScript check and production build pass. The existing browser contract fixtures were updated for the simplified manual-counter methods; the full browser contract run is the remaining check before this commit.
- The browser contract run was attempted but could not launch because this environment does not have the Playwright Chromium binary installed. Run `npx playwright install chromium` on a machine with browser-download access, then rerun the contract suite.
- Backend build, frontend production build, frontend app/test TypeScript checks and PDF/backend suites pass. Standalone lint remains unconfigured (`next lint` requests interactive setup). PDF content is developer-verified; physical printer output, school UAT, external bank/refund settlement and production recovery remain open.
- Documentation source and Word artifact are kept together: edit `school-review-report.md`, run `npm --prefix tools run build-school-report`, then validate the generated `PCDAV_school_ERP_school_review_report.docx` before committing.
- Current management DOCX validation passes: 22 ZIP parts, XML and internal relationships valid, all 301 source-text fragments present, 19,233 extracted text characters. Run `python3 tools/validate-school-report.py` after regeneration. This is a management artifact, separate from the synthetic receipt PDF worker.

## Current implementation contract

- Initial deployment is one school with one Superadmin.
- Superadmin has full operational access and, as reconfirmed on 14 November, may create Admin, Accountant and Teacher accounts. Managing existing Admin accounts remains Superadmin-only; no second Superadmin may be created.
- Admin creates Admin, Accountant, and Teacher accounts and manages lower-level accounts.
- Only Superadmin deactivates Admin accounts. Accounts with history are deactivated, never hard-deleted.
- Admission number is the primary school-facing student identifier and is unique/non-reusable within the school.
- A Teacher may have zero or one active class-teacher assignment per academic session.
- Fee-plan/assessment foundations are Level 3. Level 4 demo controls are implemented and verified, but this build remains synthetic-data-only. Do not record real payments or import live balances.

## Updated project priorities (Post-prototype verification)

### Priority 0 (P0) — Production gates and critical technical fixes

1. **Receipt script/font and printer acceptance:** Latin/Devanagari support and bundled Noto Sans Devanagari fonts are already implemented. Validate shaping, layout and actual school printer output; unsupported-script handling and font availability must still fail safely. This audit did not reverify rendered PDFs.
2. **School financial rules and policy sign-off:** Obtain formal management sign-off on the published fee circular, installment dates, concession stacking (EWS, siblings, staff), cheque bounce fees, and production receipt series (`PDAV/...` instead of demo `DEMO/FEE`).
3. **Private S3-compatible object storage provisioning:** Configure AWS S3, Cloudflare R2, or MinIO for document storage to transition out of `APP_MODE=demo` and safely unblock live admissions documents, student records, and certificate uploads.
4. **Stale-auth maintenance — implemented:** `backend/src/main.ts` runs startup/30-minute cleanup of login attempts older than one hour and expired sessions; the login controller also prunes old attempts. Verify operational scheduling/failure visibility before production rather than adding duplicate pruning.
5. **Family index mapping cleanup — implemented:** `Family_id_school_unique` is present in the schema and `20261030120000_family_index_cleanup`. Apply/verify that existing migration in each deployment; do not create a duplicate cleanup migration.
6. **Physical printer and hardware verification:** Validate actual 80mm thermal receipt printers and standard office A4 laser printers against rendered receipt PDFs and `@media print` CSS.
7. **School User Acceptance Testing (UAT):** Conduct hands-on testing by real school operators across their specific roles: Principal, Accountant, Admissions Officer, and Class Teachers.
8. **Live data migration rehearsal:** Execute dry-run imports with vendor export files, reconcile student opening balances and fee arrears against signed school totals, and practice delta cutover.

### Priority 1 (P1) — Operational certificate printing

1. **Official student certificates (TC, SLC, Fee Receipts):** Certificates like Transfer Certificate (TC), School Leaving Certificate (SLC), Character Certificate, and customized Fee Receipts are to be added and printed with each student's complete details as soon as the base sample/template is provided in the project directory.
2. **Dedicated background worker separation:** Decouple PDF generation and heavy batch imports into a separate worker queue (e.g., pg-boss or BullMQ) as operational transaction volume increases.
3. **No payment gateway required:** Confirmed requirement: no online payment gateway, parent portal, or external aggregator (Razorpay, Cashfree, BBPS) is needed. The website is strictly an internal ledger for maintaining all fee and operational records by school accountants and fee collection staff.

### Priority 2 (P2) — Expanded ERP modules and future automations

1. **Automated SMS and WhatsApp triggers:** Automated notifications for daily student absence, fee due reminders, and payment receipts will be introduced at this later stage.
2. **Examinations and grading:** Master marks registers, term-wise examinations, grading rules, and CBSE-compliant report card printing.
3. **HR, payroll, and staff management:** Staff directory, leave applications/approvals, biometric attendance integration, and monthly salary disbursement slips.
4. **Timetable and substitutions:** Master class/teacher schedules, room allocations, and daily absent-teacher substitution tracking.
5. **External accounting sync:** Double-entry journal voucher export into accounting software (Tally or Zoho Books).

## Next milestone

The active request is complete local legacy parity: [capability-map.md](capability-map.md) is approved and the scope decisions are recorded in [legacy-parity-audit.md](legacy-parity-audit.md). Review `SPEC-platform.md` before planning/implementing that module. This does not authorize deployment or provider activation. The earlier core-school Render acceptance milestone remains a separate pending release gate: use the current **17-migration** inventory, synthetic browser verification, and manual school acceptance before any production use.

Current demo defaults: automatic/selected oldest-due fee/store allocation, existing credit applied to eligible fees, one shift per cashier/business date, manual counter methods (Cash/UPI/Bank transfer/Cheque), configurable receipt prefix/scope default `DEMO/FEE/SCHOOL`, and PostgreSQL-backed PDF job bytes. These are not signed school financial rules. APP_MODE=demo disables document uploads unless private S3 storage is configured.

## Commit history for continuation

The last pre-recovery revision was `b15d39a` (`test: verify levels 1 and 2 and repair report`). The recovered application, migrations and tests are committed in `29d4c44`. This documentation/report refresh is a separate commit; use `git log --oneline -10` for its hash, since this file intentionally does not embed the hash of the commit that contains itself.

```text
e904109 feat: add levels 1 and 2 staff frontend
a144dfe feat: implement levels 1 and 2 backend
29af1ef chore: scaffold PostgreSQL backend and resumable workspace
185bfca docs: establish revised ERP requirements baseline
```

After the initial feature commits, the following fixes and verification updates were committed:

```text
ddae400 fix: align local seed sign-in hint
6949542 fix: add shared backend date helpers
3831ea0 docs: record levels 1 and 2 progress
c8d86c2 docs: include complete implementation commit log
b15d39a test: verify levels 1 and 2 and repair report
```

## Exact resume commands

```bash
git status
git log --oneline --decorate -10
cd backend
npm install
# Start a disposable local database using Docker or: npm run db:local
npm run db:migrate
SEED_SUPERADMIN_PASSWORD='at-least-12-characters' npm run db:seed
npm run start:dev
# In another terminal:
cd frontend
npm install
npm run dev
```

The first local sign-in must use the email configured by `SEED_SUPERADMIN_EMAIL` and the password supplied to `SEED_SUPERADMIN_PASSWORD`. The seed never overwrites an existing password. Do not commit `.env` files, local uploads, or database data.

The integration test command requires the same database variable:

```bash
DATABASE_URL='<fresh-disposable-test-url>' npm test -- --runInBand
```

## Verification record

Run from the repository root:

```bash
npm --prefix backend run build
npm --prefix frontend run build
DATABASE_URL='<fresh-disposable-test-url>' npm --prefix backend test -- --runInBand
```

Level 4 browser verification (from `frontend/`, with a production frontend and API using the same disposable database; the latest run used ports 3100/4100):

```bash
npx tsc --noEmit
E2E_DATABASE_URL='postgresql://pcdav:pcdav_local@localhost:5433/pcdav?schema=public' \
  PLAYWRIGHT_CHROMIUM_PATH=/path/to/installed/chrome \
  npm run test:e2e -- tests/level-4-live.spec.ts tests/level-4-contracts.spec.ts --workers=1
```

The live test requires both applications' dependencies and rejects non-local database hosts. No production credentials or seed-password changes are needed. **Seventeen migrations are currently present**; the recorded combined browser run below predates the Family cleanup migration and was not repeated during the November audit. That combined run passed 34 tests: 33 mocked Level 4 contract tests and one live synthetic flow covering collection, cash movement, correction approval, reports/statements, PDF status and shift close. Because financial history is append-only, the live run retains generated synthetic history and disables fixture accounts instead of deleting immutable records. The expected receipt-issuance-failure regression logs one simulated database error while still passing its rollback assertions. Backend integration tests must use a fresh disposable schema because the seeded demo schema already contains the one permitted Superadmin.

Historical verification recorded on 29 October 2026: backend build, frontend production build across all 33 routes, frontend app/test TypeScript checks, Prisma validation and 16-migration deployment, 82 backend tests across nine suites, 33 mocked browser contracts, one live browser/API/PostgreSQL flow and report-source validation passed. At that time the notes listed Devanagari font embedding, S3 storage, LoginAttempt pruning, Family index mapping and physical printing as technical gates. The November source inventory confirms font support and Family cleanup already exist; this is not a new test run. Standalone lint remains unconfigured; Word visual review, physical-printer approval, school UAT, external settlement and production recovery remain open.

Report refresh commands (repository root):

```bash
npm --prefix tools run build-school-report
python3 tools/validate-school-report.py
git diff --check
```

If a session stops during work, update this file with the last completed feature, failed command, changed files, and the next exact task before ending.
