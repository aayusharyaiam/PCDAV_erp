# Capability map: complete local legacy parity

**Approved initiative scope:** 14 November 2026, by the user in this session

**Status:** module boundaries, dependencies and build order approved. Individual module specifications and implementation plans still require review; no expanded features have been implemented.

**Evidence:** [legacy-parity-audit.md](legacy-parity-audit.md) — 117 unique sidebar routes, 108 completed structure captures.

## Purpose and assumptions

Reproduce the approved legacy workflows in the existing NestJS/Prisma/PostgreSQL backend and Next.js frontend. Reuse implemented core capabilities rather than replacing the application. These logical module IDs select future specifications; they do not require moving files or creating microservices.

- Work only locally with synthetic data. Never alter the existing website or send real messages/payments/provider requests.
- Preserve current local changes, immutable financial history, student identity/enrollment history and the approved four-role hierarchy.
- Keep parent payment portals, gateways and real external integrations excluded/disabled unless separately authorized. Staff app-content/access administration is a distinct scope decision.
- Broken routes and template-like pages need school/staging evidence; a label does not justify inventing a learning platform, payroll system or integration.
- The user approved bringing all observed module groups into this local initiative. The scope addenda in `prd.md` and `trd.md` record that change; their security, business-integrity and school-acceptance requirements still apply.

## Proposed module boundaries

Dependency direction is from consumer to provider: a row may consume only the modules listed under Depends on and their prerequisites. Domain interfaces and acceptance rules belong in each provider's later approved specification. Existing backend read models may expose combined data without transferring ownership of the underlying records.

| Module ID | Responsibility / legacy coverage | Current starting point | Depends on |
|---|---|---|---|
| `platform` | Staff identity/roles, school branding/general masters, scoped navigation/search, private asset adapters and audit | Existing auth/users/school scope/audit/uploads; settings and global shell incomplete | — |
| `academic-setup` | Sessions, classes/sections/streams/capacity, subjects/activities/next-class mapping, working-day calendar | Existing academic API/UI; subjects/calendar/settings gaps | `platform` |
| `employee-records` | Employee profiles, department/designation, employment lifecycle, login linkage and directory | Login User only; no employee profile model | `platform` |
| `student-registry` | Permanent student identity, enrollments, complete demographics/parents/guardians, families/siblings and controlled profile edits | Existing Student/Enrollment/Family/Guardian core; intake and bulk-edit gaps | `platform`, `academic-setup` |
| `admissions` | Enquiries/follow-ups, prospectus/acknowledgment distinctions, registration/evaluation/confirmation, enrollment conversion and linked charge/payment evidence | Existing staged applications/enrollment; legacy field/workflow gaps | `student-registry`, `payments-receipts` |
| `service-operations` | Route/vehicle/driver masters, dated student transport/hostel assignments, service lists and bus-pass data | Existing transport and hostel/fee-service assignments; hierarchy/edit/output gaps | `student-registry` |
| `store-operations` | Groups/products/clusters/vendors, stock movements, student issues and cancellation history | Existing operational inventory/issues; edit/report parity gaps | `student-registry` |
| `attendance` | Separate student and employee attendance scopes, corrections, working-day-aware summaries and reports | Student attendance/corrections exist; employee/whole-school reports missing | `student-registry`, `employee-records` |
| `timetables` | Period/slot configuration, class/subject/teacher/room schedules and dated arrangements/substitutions | No dedicated timetable implementation | `academic-setup`, `employee-records` |
| `app-content` | Staff-managed gallery/syllabus/calendar assets, diary audiences and online-class/course metadata; explicit app-access administration | No dedicated content implementation; online-exam/client semantics unresolved | `student-registry`, `employee-records` |
| `fee-ledger` | Versioned heads/plans/assessment, arrears/credit, concessions/fines and dated service billing | Existing fee assessment/credit; concession/fine policy and historical gaps | `student-registry`, `service-operations` |
| `examinations` | Terms/tests/activities, mark/measurement history, term attendance, datesheets, result rules and academic-output data | No marks/results model; read-only grids/rules unverified | `student-registry`, `attendance` |
| `payments-receipts` | Approved charge-source collection, server quotes/allocation, manual methods, numbered snapshots, corrections/refunds/reprints and cashier close | Existing student fee/store payment/receipt/approval/close core; admission-related payment meaning unresolved | `fee-ledger`, `store-operations` |
| `student-lifecycle` | Promotion/retain batch execution, withdrawal/strike-off, transfer/readmission and clearance facts | Existing teacher decisions/batches/lifecycle; policy and clearance gaps | `student-registry`, `attendance`, `fee-ledger`, `store-operations` |
| `student-documents` | Certificate/ID/profile and academic print templates, request-independent preview/authorize/issue/reprint/cancel and document snapshots | Uploads and receipt PDF related; official student documents missing | `student-lifecycle`, `examinations`, `payments-receipts` |
| `school-finance` | Accounts/groups, non-fee income/expenses, school vouchers/reversals and school-finance books | Demo payment journal/cash movements only; not full school finance | `payments-receipts`, `store-operations` |
| `front-office` | Gate passes, visitors, calls, update/document requests, post, complaints, tasks/to-dos and handover work queue | No dedicated front-office domain | `student-registry`, `employee-records`, `student-documents` |
| `communications` | Audience/template/draft/outbox/log workflows for announcements, reminders, SMS/WhatsApp/email/voice/app notifications; disabled/simulated adapters by default | Approval-count notification only; no outbound messaging | `front-office`, `app-content`, `attendance`, `payments-receipts` |
| `reporting-imports` | Cross-module reconciled dashboards/exports, source mapping/import preview/commit and exceptions | Existing student/transport/store imports and core reports; expansion needed | `admissions`, `service-operations`, `timetables`, `school-finance`, `communications` |

All modules inherit `platform` school/actor/audit boundaries through dependencies. Student enrollment persistence belongs to `student-registry`; admissions and lifecycle orchestrate its operations. Daily attendance belongs to `attendance`; examination summaries consume it without overwriting daily marks. Stock belongs to `store-operations`; settlement belongs to `payments-receipts`. School vouchers consume linked payment/stock evidence without reposting the same receipt as new income.

Admission charge/acknowledgment meaning and any payment before permanent enrollment require school evidence. Admissions consumes the approved payment contract; it does not issue an independent financial receipt or make the payment provider depend on the admissions workflow. The later specifications must settle charge-source/payee validation before implementing that link. Existing standalone registration/enrollment work does not need to be rebuilt while this boundary is resolved.

Messages are downstream consumers: domain operations do not depend on the communications module to commit or report success. Local outbox simulation must say **simulated/not delivered**, not claim provider delivery. Official document issuance belongs to `student-documents`; front office manages the office request/handover and references an issued document rather than duplicating certificate numbering. This keeps dependencies acyclic.

## Proposed dependency/build order

The order is for missing slices and acceptance work, not a rebuild of completed foundations. Modules in a layer have no dependency on each other; no delegation or concurrent agent execution is implied.

1. `platform`
2. `academic-setup`, `employee-records`
3. `student-registry`, `timetables`
4. `service-operations`, `store-operations`, `attendance`, `app-content`
5. `fee-ledger`, `examinations`
6. `payments-receipts`, `student-lifecycle`
7. `admissions`, `student-documents`, `school-finance`
8. `front-office`
9. `communications`
10. `reporting-imports`

Each domain's basic lists, filters, local reports and tests ship with its slice. The last layer integrates cross-domain totals and expanded imports; it does not postpone all reporting. Unavailable requirements may remain evidence-blocked, but cannot be labelled complete or replaced by a placeholder.

## Approved decisions and remaining gates

1. **Expanded scope — approved:** include all observed module groups, overriding their earlier deferrals for this local initiative. The user accepted the boundaries and dependency/build order above.
2. **Exclusions — retained:** internal staff only; no public parent portal or online payment gateway. App-content/access administration is staff-side only.
3. **External effects — simulated locally:** synthetic recipients and explicitly simulated/not-delivered outcomes; no external messages, payments, device, conferencing or provider calls. Real activation needs separate authorization and evidence.
4. **Account-provisioning conflict — resolved:** the user confirmed Superadmin may create Admin, Accountant and Teacher accounts, matching the current API/newer README. Existing Admin-account management stays Superadmin-only; no second Superadmin may be created.

Payroll, leave, biometric integration, external accounting sync, full online-exam delivery/proctoring and a complete learning platform are **not verified by the captured navigation/structures**. Specify them only if the school confirms they are required; do not claim the existing website provides them merely because older roadmap proposals mention them.

Write/review one module specification at a time in dependency order, named by its stable module ID at the project root. The first is `SPEC-platform.md`; its review is a separate gate from initiative-scope approval. Only an approved specification proceeds to a task plan and local implementation. Scope exclusions and unavailable behavior stay explicit in the parity matrix. User approval of this map is not school approval of rates, official templates, transaction behavior or production use.

## Module specification register

| Module | Specification | Status |
|---|---|---|
| `platform` | [SPEC-platform.md](SPEC-platform.md) | Draft for user review; no implementation plan or expanded features yet. |

The other approved module specifications have not been written; work proceeds in the approved dependency order after each review gate.
