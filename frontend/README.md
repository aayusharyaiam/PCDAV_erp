# Frontend application

The frontend is a Next.js + React + TypeScript staff workspace. It is deliberately separate from `backend/` for independent Render deployment.

**Documentation revision:** 0.8 — 14 November 2026. This is a synthetic-data staff workspace, not an approved production release. The observed local expansion is approved, **not implemented**; [SPEC-platform.md](../SPEC-platform.md) is still a draft. Read [PROGRESS.md](../PROGRESS.md), [legacy-parity-audit.md](../legacy-parity-audit.md) and [capability-map.md](../capability-map.md) for the current scope/gaps. Application builds/browser tests and the earlier Render deployment were not rerun in this documentation pass.

## Local setup

Run from `frontend/`, with the local database/API already running. Preserve an existing `.env.local`; the [root README](../README.md) provides PowerShell equivalents and combined `npm run dev` startup.

```bash
test -f .env.local || cp .env.example .env.local
npm ci
npm run dev
```

Open `http://localhost:3000`. Browser API calls use same-origin `/api/v1` routes; Next.js proxies them to `API_INTERNAL_URL` (default `http://127.0.0.1:4000`) so session cookies and CSRF checks remain same-origin.

## Implemented levels 1–4 and core school workflows

- Staff sign-in and forced first-login password change.
- Role-aware navigation for Superadmin, Admin, Accountant, and Teacher.
- Dashboard with application/class/staff/student lists. Current shell school/session labels are partly hard-coded, and summary cards use capped list lengths rather than reconciled school totals; dynamic context/search and full aggregates remain parity gaps.
- User and role management screen with hierarchy-aware account creation/deactivation controls.
- Academic setup screen for sessions, classrooms, capacity, and Admin class-teacher assignment.
- Admissions list, filters, draft registration modal, application review, approval, and enrollment confirmation.
- Student registry with admission-number-first search.
- Student 360 with identity, family/guardians, enrollment history, admission history, and permission-sensitive details.
- Audit history screen.
- Fee-head and versioned fee-plan workspace for Admin/Superadmin, with accountant read access.
- Student fee ledger with assessment preview, outstanding balance, and student-credit display.
- Dated transport/hostel service-assignment workspace.
- Transport management workspace with route/vehicle masters, driver details, student allocation, capacity validation feedback, and operational report filters.
- Store management workspace with group/vendor/product masters, stock receipts, inventory counts, student item issues, cancellations, low-stock visibility, and open issue balances.
- Payment collection with server-controlled or explicitly selected fee/store allocation, partial payments and advance credit, cash change, selectable manual Cash/UPI/Bank transfer/Cheque methods, and frozen-payload idempotent retries across reloads. The application operates strictly as an internal staff collection ledger; there is no payment gateway, online aggregator or parent payment portal.
- Receipt register with immutable school/student/payer/allocation snapshots, reasoned reprint events, current-status PDF jobs and download/retry/status actions. Accountants submit correction requests; Admin/Superadmin decisions apply exact corrections once. Accountants can clear cheques; direct bounce/reversal/refund remains Admin/Superadmin-only.
- Cashier shift opening for all payment modes, server expected-cash review, deposits, handovers, Admin expenses, counted cash, and reasoned variance close. Only the cashier or Admin/Superadmin can close a shift.
- Finance request inbox, versioned demo policy editor, fee/store selection, student statements, dues/collection/journal reports, and role-aware Level 4 navigation.
- Accessible focus states, responsive layouts, keyboard-friendly forms, loading/error states, and API reconnect indicator.

## Remaining work and production boundary

- Production-approved financial rules, private object storage, physical printer output approval, full school UAT, backups/restore and live migration. Parent portals and payment gateways remain excluded. Communications now belong to the approved local initiative but may produce only synthetic, explicitly **simulated/not-delivered** results, with no provider/payment/device/conferencing calls. The current PDF path is a synthetic demo worker backed by PostgreSQL bytes, not the final production object-storage worker.
- Attendance, correction approval and Promote/Retain screens are available under `/attendance` and `/promotion`.
- Withdrawal/strike-off, transfer/readmission, CSV imports, enrollment/admission reports and store operational reports are available under `/lifecycle`, `/imports` and `/reports`.
- Official student certificates such as TC/SLC remain unimplemented and template-gated; fee payment receipts already exist. Full masters/profiles, front office, concessions/fines, exams, timetables, employees/employee attendance, school-finance vouchers, app content and communications remain partial or missing. Review the draft platform specification before its plan; a listed module or proposed API does not mean a working screen exists.

Quotes support automatic oldest-due allocation or explicit fee-obligation/store-issue selection, matching the current collection UI and API. Store issues participate in eligible settlement; stock receipts are inventory receipts, not payment receipts.

For a synthetic demonstration: sign in as Accountant/Admin, open a shift in `/cashier`, review `/finance/policy`, find an assessed student in `/fees/collect`, create/review a selected or automatic quote, record the test payment, inspect `/statements` and `/reports`, submit/approve a correction in `/finance/requests`, open its snapshot in `/receipts`, check PDF status/download/retry, record a movement, and reconcile/close the shift. Never create a fresh collection/refund command to resolve an uncertain response. The generated management Word report is unrelated to payment receipt rendering.

## Build

```bash
npm run build
npm run start
```

## Browser tests

```bash
PLAYWRIGHT_CHROMIUM_PATH=/path/to/chrome npm run test:e2e
```

The tests cover login, the role-aware dashboard, admission-number student search, Student 360, academic setup, audit navigation, fee/ledger/service workspaces, transport/store workspaces, Level 4 finance screens, and the same-origin API proxy. The API must be running and the frontend must be available at `E2E_BASE_URL` (default `http://localhost:3000`). Set `E2E_EMAIL` and `E2E_PASSWORD` for the local Superadmin account. Playwright browser binaries are environment-specific; set `PLAYWRIGHT_CHROMIUM_PATH` when the normal Playwright installer is unavailable.

The mobile check uses a 390×844 viewport and verifies the mobile navigation drawer, registry navigation, core search field, and that the document has no horizontal overflow.

### Level 4 frontend contract tests (mocked API)

With the frontend running, no backend/database is required for this suite:

```bash
npx tsc --noEmit
npm run build
npm run start
# In another terminal:
npm run test:e2e -- --list
PLAYWRIGHT_CHROMIUM_PATH=/path/to/chrome npm run test:e2e -- tests/level-4-contracts.spec.ts --workers=1
```

`tests/level-4-contracts.spec.ts` uses the real UI with mocked responses based on the backend DTOs/controllers/services and Prisma models. It asserts exact request bodies, quote selection/policy rendering, manual Cash/UPI/Bank transfer/Cheque posting, identical payload/key retries after reload and expiry, advance credit, stale quote/policy rejection, immutable receipt snapshots, reprint/PDF actions, role-sensitive correction requests, policy editing, reports/statements, payout movements and cashier opening/closing. It also checks pagination. These tests do not establish live backend/database integration or verify physical print output.

### Level 4 live browser smoke test (opt-in)

Start the API and frontend against the same **local disposable PostgreSQL database**, install both applications' dependencies, and run from `frontend/`:

```bash
E2E_DATABASE_URL='postgresql://pcdav:pcdav_local@localhost:5433/pcdav?schema=pcdav_test_level4' \
  PLAYWRIGHT_CHROMIUM_PATH=/path/to/installed/chrome \
  npm run test:e2e -- tests/level-4-live.spec.ts tests/level-4-contracts.spec.ts --workers=1
```

The example schema must be separately provisioned, owned and fresh, with all reviewed migrations applied; both the isolated API's `DATABASE_URL` and `E2E_DATABASE_URL` must target it. Do not repoint the running demo API or use its seeded/default schema. The live smoke flow provisions a generated Accountant and synthetic school/student/fee/store balance, signs in through the actual browser, collects cash, deposits/handovers cash, submits and approves a correction, verifies report/journal/statement reconciliation, exercises the receipt PDF path and closes the shift. Browser tests require a local Playwright Chromium binary; install it with `npx playwright install chromium` when browser-download access is available. Because financial history is append-only, synthetic runs retain generated history and disable fixture accounts instead of deleting immutable records. The live test refuses non-local database hosts and skips unless `E2E_DATABASE_URL` is explicitly set; it does **not** itself prove schema ownership or emptiness. Physical printing remains unverified. Never open or submit writes to the existing website to validate these local tests.

## Render service notes

The frontend is deployed as its own Render Web Service with root directory `frontend`. Build with `npm ci && npm run build`; start with `npm start`. Set `API_INTERNAL_URL` to the backend service's private/public URL as described in `../DEPLOYMENT.md`. The frontend can build before the backend exists, but API calls remain unavailable until the backend and database are healthy.
