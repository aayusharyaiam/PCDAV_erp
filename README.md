# PCDAV School ERP

PCDAV is a staff ERP for P DAV Public School. The current demo supports admissions, student records, academics, attendance, fee collection, transport, store operations and related reporting. It uses a Next.js frontend, a NestJS API and PostgreSQL.

**Full legacy feature parity remains incomplete.** The 13 December 2026 review confirmed 117 legacy menu routes. Of the 108 pages checked, 97 returned HTTP 200 and 11 returned errors. The remaining nine routes were confirmed from the menu. The live inspection did not test transactions.

| Document | Audience and purpose |
|---|---|
| [School Management Review Guide](PCDAV-school-management-guide.docx) | Staff and school management. Includes role-based walkthroughs, a module comparison, and the detailed route tables. |
| [Legacy ERP parity audit](legacy-parity-audit.md) | Maintainers and future agents. Compares all 117 legacy routes against the current ERP and records gaps, evidence limits and acceptance requirements. |

## What staff can review

- **Admissions and students** — application review, enrollment, Student 360, student lifecycle, CSV import previews and enrollment reports.
- **Academics and attendance** — school details, sessions, classrooms, subjects, class-teacher assignment, attendance corrections and promotion batches.
- **Fees and cashier** — fee plans, assessments, student balances, manually recorded payments, receipt PDFs, approvals, shift reconciliation and reports.
- **Transport, hostel and store** — routes, vehicles, dated student assignments, products, stock movements, student issues and operational reports.
- **Staff access** — role-based navigation and authorization, password changes, account management and audit history.

Exams, timetables, employee management and attendance, certificates, communications and front-office registers remain major gaps. The parity audit lists gaps within existing modules as well. Use synthetic data for this demo. Manual Cash, UPI, bank transfer and cheque entries record the chosen payment method without initiating a payment. Live gateways, real message delivery and a public parent portal are outside the approved scope.

## Run locally

Use the Node.js version in [.nvmrc](.nvmrc). With Docker Compose:

```bash
docker compose up --build
```

For a fresh Compose demo, set `SEED_SUPERADMIN_PASSWORD` privately in your shell and run `docker compose exec -e SEED_SUPERADMIN_PASSWORD backend npm run db:seed -- --demo` from another terminal.

To run with Node.js directly, install the locked dependencies:

```bash
npm ci
npm ci --prefix backend
npm ci --prefix frontend
```

For a new setup, create `backend/.env` and `frontend/.env.local` from the corresponding example files. Set a private demo seed password in the ignored backend environment file. Start PostgreSQL with `docker compose up -d db` or `npm --prefix backend run db:local`. Point the backend at your intended local demo database, then run:

```bash
npm --prefix backend run db:migrate
npm --prefix backend run db:seed -- --demo
npm run dev
```

The frontend starts at http://localhost:3000 and the API at http://localhost:4000. Run the seed once for a fresh demo database. See the [backend setup](backend/README.md), [frontend setup](frontend/README.md) and [Render deployment instructions](DEPLOYMENT.md) for environment details.

## Verify changes

```bash
npm run build
```

Run `npm test` only with `DATABASE_URL` pointing to a fresh disposable database or schema that you own. Backend integration tests mutate their database. See [backend test setup](backend/README.md) for the test commands and isolation requirements. Use the Word guide for staff review with sample records. GitHub Actions runs build, migration and test checks. The [deployment guide](DEPLOYMENT.md#github-ci-and-gated-render-deployments) explains the optional gated Render deployment and public sign-in metadata.

## Maintain the documentation

Update the [parity audit](legacy-parity-audit.md) when a workflow changes. Record the relevant screen, API, persistence and verification evidence. The Word guide reads its review instructions and comparison tables from that file.

```bash
npm ci --prefix tools
npm --prefix tools run build-school-report
python3 tools/validate-school-report.py
```

The [capability map](capability-map.md) records approved module boundaries. The [draft platform specification](SPEC-platform.md) records unresolved decisions. The [implementation handoff](PROGRESS.md) preserves verification history. The [product requirements](prd.md), [technical requirements](trd.md) and [design](design.md) retain requirements and decisions used by the application.
