# Legacy ERP parity audit

**Reviewed:** 13 December 2026

**Application baseline:** `4a68793`

**Legacy portal:** <https://pdav.webanlytic.in/software/login/index>

**Status:** Functional parity remains incomplete.

## December 2026 implementation update

The earlier December attempt could not reach the portal. On 13 December, the authenticated sidebar contained the same 117 unique routes as the November inventory. The inspection used page navigation with form submissions and background data requests blocked after sign-in. Only route and page-structure evidence was retained.

The 108 routes with November page captures returned 97 HTTP 200, seven HTTP 404, and four HTTP 500 after two timed-out store pages were retried. Three HTTP-200 pages still exposed PHP error messages. The other nine routes remain sidebar evidence only in this comparison. HTTP responses and visible page structure do not establish that a transaction or integration works.

Local changes since November include scoped dashboard totals, editable school contact details, and the current session in the staff workspace. Admins can now create subjects and assign them to classrooms at `/academic/subjects`. At `/academic` they can also make an existing session current and open or close admissions. Legacy branding uploads, demographic and birthday widgets, activity types, and the full next-class mapping workflow remain pending.

The staff portal now has a school-branded header and footer, grouped role-aware navigation, and a phone menu. Static loading placeholders cover the dashboard and selected workspaces, while receipt PDF controls load when a receipt is opened. The [release checks](https://github.com/aayusharyaiam/PCDAV_erp/actions/runs/49126884550) passed. The Render deployment job was skipped.

## School management review

This guide is for reviewing the PCDAV staff ERP with sample data. Sign in at the review site provided by your administrator. The desktop sidebar groups pages by task. On a phone, open the menu in the school header to reach the same workspaces. Your account role determines which pages appear. Use a separate demo account for each role you want to review. Record the result as Pass, Issue, or Blocked and note the screen, role, and sample record used.

Use sample student and payment records. The fee counter records payment details and generates demo receipts. It does not move money or send messages. The public parent portal and live payment gateway are outside the approved scope.

### Review the refreshed layout

Check the school name in the header and look for the academic session beside your name on desktop or in the phone menu. Try the same task on a computer and a phone. Open Students from the menu, run a sample search, and open the student record. While records load, pale placeholders appear before the results. Swipe sideways inside a wide table to reach its remaining columns.

Open a sample receipt and check its details. The PDF controls load separately when you open the receipt. Sign out from the header on desktop or from the phone menu.

The refresh was checked across 30 staff screens at phone, tablet, and desktop widths. Use the review site supplied by the school administrator to confirm which version is available to your account.

### What you can check in the new ERP

| Workspace | Who checks it | What to try with sample data |
|---|---|---|
| Sign in, dashboard and account access | All staff | Sign in, find a workspace in the desktop sidebar or phone menu, and compare the dashboard totals with the appropriate registry. Check that your account can open its assigned pages. |
| School details, users and audit history | Admin or Superadmin | Review the school name, contact details and admission prefix. Review staff access and find a recorded settings change in Audit history. |
| Academic setup and Subjects | Admin or Superadmin | Create a sample session and classroom, set the current session, change admissions availability, add a subject, assign it to a classroom and reload to confirm it stayed saved. |
| Admissions and Students | Admin or Superadmin | Register a sample applicant, check duplicate suggestions, review the application and enroll it. Find the student by admission number. Open the student record to review guardians, class history and documents, where available to your role. |
| Attendance and attendance corrections | Teacher and Admin | Mark a class register on a sample date. Request a correction using the Teacher account and review it using the Admin account. Reopen the register to check the outcome. |
| Promote / Retain and student lifecycle | Teacher and Admin | Record a sample decision, preview a promotion batch and inspect the destination class. With a disposable student record, check withdrawal, transfer or readmission history. |
| Fee plans, fee ledger and service charges | Admin and Accountant | Use an existing sample plan or configure one with an Admin account. Preview and assess a charge. Compare the resulting balances and check the effect of dated hostel or transport assignments. |
| Collect payment, Receipts and Student statement | Accountant or Admin | Record a sample partial payment and compare the remaining amount with the statement. Open a receipt, request a PDF and check that the receipt shows the current status. |
| Cashier shifts, approval inbox and financial reports | Accountant and Admin | Open a demo shift, record a sample cash movement, submit a correction request and review it with an Admin account. Compare receipt totals with the cashier reconciliation and report filters. |
| Transport management | Admin or Accountant | Review a sample route, vehicle and driver, assign a student for a date range and check the allocation report and history. |
| Store management and store reports | Admin or Accountant | Review the product and supplier records, post a sample stock receipt and issue an item to a student. Compare stock and outstanding items with the store reports. |
| Imports and enrollment reports | Admin or Superadmin | Preview a small synthetic CSV, inspect validation errors, import the valid rows and check the resulting records and report totals. |

### Existing ERP compared with the new ERP

| Area | Existing ERP | New ERP | Remaining work or evidence |
|---|---|---|---|
| Home | School counters, birthday lists and filters | Responsive school dashboard with role-aware totals, recent applications and classroom capacity | Birthdays, demographic breakdowns and follow-up metrics |
| Manage School | School and session settings, access, classes, subjects and other masters | School contact settings, staff access by role, sessions, classrooms and subject assignment | Branding, additional masters and configuration screens, and configurable access rules |
| Front Office | Visitors, gate passes, calls, requests, post, complaints and tasks | Admissions records capture some enquiry information | Dedicated front-office registers and their approval workflows |
| Admissions | Enquiries, registration, evaluation, confirmation and prospectus records | Applications, duplicate checks, review and enrollment | Evaluation scoring, follow-up history, detailed profile fields and prospectus transactions |
| Sibling Management | Sibling linking, ranking and lists | Family and guardian records, with a family-link API | Operator linking, rank, dashboard and printed lists |
| Fee Management | Collection, dues, receipts, discounts, fines, hostel and fee reminders | Fee plans, assessment, collections, dues, receipt history, dated services and statement | Individual concessions, fine and reminder rules, historical reports and exact print formats |
| Store Management | Stock, products, vendors, issues, receipts and collection reports | Products, vendors, stock receipts, issues, cancellations and operational reports | Full legacy reporting, filters, edit screens and print formats |
| Student Management | Student register, master editing, filters, certificates and student print lists | Registry, Student 360, lifecycle operations and enrollment reports | Profile field coverage, advanced filters, bulk editing, ID cards and certificates |
| Exam Management | Exam setup, marks, datesheets and academic reports | Subjects and daily attendance are available as building blocks | Exam records, marking, grading, publication and approved outputs |
| Application Management | Gallery, syllabus, calendar, diary, classes, online exams and courses | Staff ERP screens for local school operations | Staff app-content workflows and confirmation of unclear legacy screens |
| Timetable | Time slots, class schedules and substitutions | Class-teacher assignments | Period timetable, conflict checks and substitutions |
| Communications | Announcements, inbox and channel logs | Staff approval inbox for financial requests | School announcements, message templates, delivery simulation and logs |
| Transport Management | Route and vehicle records, allocations and printed lists | Routes, vehicles, driver details, capacity checks and dated student allocation | Route hierarchy, full master editing, bus passes and printed sheets |
| Finance Management | Accounts, income and expense vouchers, and books | Fee-counter ledger, shift close, corrections, reconciliation and reports | School-wide accounts, non-fee vouchers and financial books |
| Employee Management | Employee profiles, directory and employment status | Staff sign-in accounts with role controls | Employee records, directory, job history and employee lifecycle |
| Manual Attendance | Student and employee registers and reports | Daily student attendance and correction requests | Employee attendance, working-day rules and summary reports |

### Record your findings

For each issue, note the workspace, the task you tried, your account role, what you expected, and what you saw. Use sample record numbers in feedback. Mark a gap as Blocked when the comparison table lists the workflow as pending. School sign-off on policy, printed formats and real-data readiness is a separate step.

## 1. Outcome and safety boundary

This section records the November 2026 structure capture and its operating boundaries. The current local application covers core admissions, student/family records, academic setup, attendance, promotion/lifecycle, fee assessment and collection, receipts, approvals, transport, hostel assignments, store operations, imports, and reports. It does **not** cover every legacy module or every control within those core modules.

- The normalized sidebar has **117 unique page routes across 16 groups**, including Home.
- **108 sanitized page-structure records** were captured: **97 HTTP 200**, **7 HTTP 404**, and **4 HTTP 500**. Three HTTP-200 pages also displayed PHP errors.
- One fee-dashboard navigation stalled; eight other routes were withheld for safety or historical timeout concerns. They remain in the inventory.
- Every saved structure record reported the read-only guard active. The final captured POST list contained only the authorized login request. No record/settings changes, payment collection, approval, promotion, certificate/receipt issuance, or notification sending was submitted.
- The authenticated audit browser and its remaining isolated-profile Chrome processes were closed after discovery.

Production inspection establishes visible structure, not transaction outcomes. Scripts, fetch/XHR, background connections, timers, pop-ups, and post-login interaction/submission were blocked. Consequently, some dynamic grids, dependent selectors, and forms did not load. A zero-control capture does not prove that a feature has no controls. An HTTP-200 page does not prove that a workflow works.

## 2. Evidence and interpretation

### Evidence marks

| Mark | Meaning |
|---|---|
| V | HTTP 200; visible structure captured. No write behavior verified. |
| V* | HTTP 200 with PHP-error signals; some structure captured. |
| E404 / E500 | Error response captured; successful workflow unavailable. |
| T | Navigation stalled; no completed structure record. Do not repeatedly request it. |
| M | Sidebar route only in this review; deliberately withheld. |

`F/T` in the tables means the number of captured non-hidden controls / header-bearing tables. It includes filters, notification dialogs, repeated salutation controls, and radio options; it is **not** the number of persisted business fields. Table counts exclude tables with no captured headings. Record values, hidden fields, table-body inputs, and row-specific identifiers are not reproduced here. Numerical cells accidentally included among legacy header elements are not treated as column specifications.

### Local coverage marks

| Mark | Meaning |
|---|---|
| R | Related local UI/API exists, but the stated gaps and behavioral acceptance remain. Not a complete-parity claim. |
| B | Relevant backend capability exists without the corresponding complete operator workflow. |
| N | No dedicated equivalent found; a similarly named feature must not be substituted. |
| U | Legacy requirements unavailable or ambiguous; school/staging evidence needed before specification. May accompany R or N. |

Routes below are relative to `https://pdav.webanlytic.in/software/`; spelling and case are retained. Local routes are relative to `http://localhost:3000`; API paths are beneath `/api/v1`. Mapping several legacy pages into one local workspace is acceptable only when every approved operation remains reachable and independently testable.

### Source register

| Source | Material / use |
|---|---|
| November sidebar | Temporary `C:\Users\aayus\AppData\Local\Temp\opencode\pcdav-live-menu.json`; normalize by excluding module-heading aliases, empty groups, and duplicate routes. The stray Deleted Receipt group aliases the existing Store route. |
| November structures | Temporary `C:\Users\aayus\AppData\Local\Temp\opencode\pcdav-live-structure\`; 108 JSON records with requested path, capture time, guard state, response status, error signals, headings, tabs, control descriptors, form destinations/methods, buttons, and table headings. Filename convention: controller + `__` + action + `.json`. This document retains the route-level findings and selected structural details; temporary files are not a permanent archive. |
| Historical legacy evidence | [feature-audit.md](feature-audit.md), evidence E01–E40, and [reference-data.md](reference-data.md). Earlier observed options and source-defined behavior are historical, not re-executed November workflows. |
| Approved boundaries | [prd.md](prd.md), [trd.md](trd.md), [design.md](design.md), and [roadmap.md](roadmap.md). The parity request has not yet superseded exclusions, permissions, or policy gates. |
| Current local evidence | Current source inventory at `4a68793`, including 33 Next.js page entries (root redirect included), role navigation, controllers and persistence. Older captures remain the source for historical control counts. [PROGRESS.md](PROGRESS.md) preserves earlier implementation and test history. |

Local implementation sources used for mapping:

- `frontend/src/app/**/page.tsx` and `frontend/src/components/AppShell.tsx`: available operator screens and fixed role navigation.
- `backend/prisma/schema.prisma`: actual persistence, including Application, Student, Family/Guardian, Enrollment, attendance/corrections, fees/payments, store, transport, lifecycle, and imports. Staff `User` accounts are not employee profiles; `FeeObligation` records are not examination marks.
- `backend/src/academic.controller.ts`, `users.controller.ts`, `auth.controller.ts`, and `auth.ts`: school/session/class/subject and staff-account boundaries.
- `backend/src/admissions.controller.ts`, `students.controller.ts`, `documents.controller.ts`, and `dto.ts`: registration, enrollment, student/family edits, uploads, and supported fields.
- `backend/src/fees.controller.ts`, `services.controller.ts`, `transport.controller.ts`, and `store.controller.ts`: assessment and operational masters/assignments.
- `backend/src/payments.controller.ts`, `payment.service.ts`, `approval.controller.ts`, `receipt-pdf.renderer.ts`, and the finance services: payments, corrections, receipts, and synthetic financial controls.
- `backend/src/attendance.controller.ts`, `attendance.service.ts`, `promotion.controller.ts`, `lifecycle.controller.ts`, `imports.controller.ts`, `reports.controller.ts`, and `reports.service.ts`: classroom attendance, lifecycle, imports, and report definitions.

### Current verification

- The backend and frontend production builds passed. The 33 route entries in the screen inventory below match the frontend source tree.
- All 17 migrations applied on a fresh disposable PostgreSQL database. On the pinned Node.js 22.23.3 runtime, 81 of 82 backend tests passed. In `backend/test/receipt-pdf.spec.ts`, the unsupported-text assertion expects the Devanagari name fixture to fail, while the renderer with bundled Devanagari fonts returns a ready PDF. That audit run had one failure. During the subsequent UI and CI work, the unsupported-text fixture was changed to use text outside the supported repertoire. The pinned-runtime suite then passed all 82 tests.
- The earlier run on Node.js 26.15.0 also failed while decompressing PDF content in the concurrent-void test helper. That assertion passed on the pinned runtime.
- The Word package and its comparison tables were validated against this Markdown. Visual pagination, physical printing and school acceptance still require review.

### Current ERP screen inventory

Use this reverse index when checking whether a local feature already exists. Several legacy screens map to one staff workspace, and some local workflows have no one-to-one legacy page. Verify access in both `AppShell.tsx` and the matching API controller. Account role, school scope and classroom assignment can change what is available.

| Local area | Route(s) |
|---|---|
| Entry and session | `/`, `/login`, `/change-password`, `/dashboard` |
| Settings and access | `/settings/school`, `/users`, `/audit` |
| Academics and attendance | `/academic`, `/academic/subjects`, `/attendance`, `/attendance/corrections`, `/promotion` |
| Admissions, students and lifecycle | `/applications`, `/applications/[id]`, `/students`, `/students/[id]`, `/lifecycle/withdrawals`, `/lifecycle/transfer-readmission`, `/imports` |
| Fees and student receipts | `/fees/plans`, `/fees/ledger`, `/fees/collect`, `/receipts`, `/statements` |
| Cashier and approvals | `/cashier`, `/finance/policy`, `/finance/requests` |
| Transport, hostel and store | `/transport`, `/services`, `/store` |
| Reporting | `/reports`, `/reports/enrollment`, `/reports/operations` |

## 3. Complete route-to-local gap matrix

### Home — 1 route

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Home | `admin/view_dashboard` | V · 1/2 | Operational counters; student/employee birthday headings; DOB filter | R `/dashboard` | Demographics, birthdays, follow-ups, and full-school aggregates absent. Local cards show server totals with role and session scope where applicable. |

### Manage School — 15 routes

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| School Details | `admin_setting/school_detail` | V · 16/0 | Default session, logo, school contacts, letterhead/header and upload-location controls | R `/settings/school` and staff workspace | Website, logo, letterhead and per-output headers remain absent from School persistence. |
| Session Record | `admin_setting/session_detail` | V · 0/0 | Session Record heading; dynamic details blocked | R `/academic`, `/promotion` | Historical E03 describes dates, current/admission flags and promotion link. Short name/history presentation and exact legacy rollover remain unverified. |
| General Settings | `admin_setting/manage_user` | V · 13/10 | User type, department, designation, salutations, gender, marital status, category, religion, blood group, house, enquiry source tabs | N masters; R `/users` staff accounts | Configurable demographic/HR/source masters missing. Fixed security roles must not be replaced with arbitrary legacy user types. |
| Access Rights | `admin_setting/manage_module` | V · 3/2 | Manage/Assign Access; role/module assignment; View/Add/Edit/Delete and menu-order headings | R `/users` and server role checks | No configurable permission matrix or navigation ordering. Any permission expansion must preserve the approved account hierarchy and enforce scope in the API. |
| Login Settings | `admin_setting/manage_login` | V · 0/1 | Student/admission/class table with a Password heading | N student/app login; R secure staff resets | No password values collected. Do not reproduce credential exposure. Student/parent login scope conflicts with the existing portal exclusion. |
| Class & Subject | `admin_setting/add_class` | V · 8/4 | Class, subject, activity type, subject-to-class assignment; capacity/next-class headings | R `/academic`, `/academic/subjects` | Subject creation and classroom assignment are available. Activity types, subject ordering, and the full next-class workflow remain pending. |
| Notification Setting | `admin_setting/notification_setting` | V · 2/2 | Predefined Notification, Notification Template, SMS Setup; channel/message headings | N | Template, channel-policy and provider settings absent. No production provider configuration may be reused. |
| Fee Settings | `admin_setting/fee_settings` | V · 10/2 | General, Fee Head, Fee Structure, Late Fine; previous-session block and bounce-charge controls | R `/fees/plans`, `/finance/policy` | Concession/fine schedules, per-head month rules and production deadlines require signed policy; legacy mid-session transport warning is not a replacement rule. |
| Fee Official Settings | `admin_setting/fee_settings_official` | E404 · 0/0 | Not found | U; R financial policy only | Obtain intended official receipt/settings requirements; do not infer them from the label. |
| Exam Settings | `admin_setting/exam_settings` | V · 9/4 | General, terms, tests/max marks, term-test mapping, co-scholastic activities; admit-card settings | N | Examination configuration, grading rules and output policy missing. |
| Transport Settings | `admin_setting/transport_settings` | V · 8/2 | Add Route/Add vehicle; destination/cost/main route; vehicle type/route/seats | R `/transport` | Main/sub-route hierarchy, vehicle-route master association/type and existing-master editing incomplete. Dated allocation rates already exist. |
| App Access | `admin_setting/app_detail` | E404 · 0/0 | Not found | N/U | Exact app authorization and client scope unknown; do not infer a parent portal. |
| App Settings | `admin_setting/app_settings` | E500 · 0/0 | Server error | N/U | Intended settings and integration behavior unavailable. |
| Biometric Settings | `admin_setting/biometric_settings` | E500 · 0/0 | Server error | N/U | Device protocols, mappings and reconciliation unknown; no local biometric connector. |
| Working Day | `admin_setting/working_day` | E500 · 0/0 | Server error | N/U; session dates exist | No school holiday/working-day calendar. Session date ranges alone do not provide working-day counts. |

### Front Office — 11 routes

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Dashboard | `front_office/front_dashboard` | V · 0/2 | Requests, complaints, gate passes, tasks; outgoing/incoming post headings | N | No front-office aggregate/work queue. |
| Gate Pass | `front_office/gate_pass` | V · 9/0 | Pass-for/date filters; notification dialog | N | Issue/authorize/return history and actual pass fields unverified; no local register. |
| Request Manager | `front_office/request_update` | V · 10/0 | Request-of/date/status filters; notification dialog | N | Profile/update-request workflow missing. Financial approval requests are not an equivalent. |
| Request Document | `front_office/request_document` | V · 9/0 | Status, enquiry/contact reference, notification dialog | N | Request assignment, printing/signing/handover states missing; see historical E32 states. |
| Visitor Book | `front_office/visitor_book` | V · 10/0 | Purpose/date/status filters; notification dialog | N | Visitor entry/exit and visit-detail form require staging evidence. |
| Call Log | `front_office/call_log` | V · 9/0 | Next-calling-date/status/enquiry filters; notification dialog | N | Dedicated call history, follow-up ownership and outcomes missing. |
| Postal Dispatch | `front_office/postal_dispatch` | V · 9/1 | To/from title, reference, address, note, date, attachment/tracking controls | N | Outgoing post register, attachments, tracking and audited edits/cancellation missing. |
| Postal Receive | `front_office/postal_received` | V · 8/1 | From/to title, reference, address, note, date, attachment, handed-to controls | N | Incoming post and handover register missing. |
| Complain | `front_office/complain` | V · 10/0 | Complain-by/type/status filters; notification dialog | N | Complaint ownership, resolution history and intake fields missing/unverified. |
| Task manager | `front_office/task_manager` | V · 0/1 | Task Name, Type, Method, Status headings | N/U | Task semantics and execution/scheduling rules unknown; do not run legacy tasks. |
| To Do List | `front_office/to_do` | V · 2/1 | Title, due date; added-date list | N | Personal/team task CRUD, visibility and completion rules missing. |

### Admission Mgmt. — 7 routes

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Dashboard | `admission_mgnt/add_dashboard` | V · 0/1 | Class capacity, new admission, promoted/student counts | R `/reports/enrollment`, `/applications`, `/academic` | Pipeline/follow-up dashboards and complete capacity reconciliation differ. |
| Enquiry | `admission_mgnt/view_enquiry` | V · 21/0 | Session/class/category/source, call/meeting/update/date/status filters; notification dialog | R `/applications` | Dedicated enquiry/follow-up history, meetings, missed-call counters, full filters and messaging missing. |
| Payment Receipt — prospectus | `admission_mgnt/view_prospectus` | V · 21/0 | Prospectus filters plus notification dialog | R applications/receipts only | No prospectus-sale/acknowledgment workflow; charge identity and actual payment link unverified. |
| Registration | `admission_mgnt/add_registration` | V · 47/0 | Student, sibling, family, residential address and document sections | R `/applications` | Large profile gap: demographic/medical/bank details, separate parent/guardian records, meetings and sibling intake. See section 4. |
| Evaluation | `admission_mgnt/add_evaluation` | V · 21/0 | Applicant/date/type/status filters; notification dialog | R `/applications/[id]` decisions | Evaluation criteria/scoring, stage-specific history and full filters unverified/missing. |
| Confirmation | `admission_mgnt/add_confirmation` | V · 21/0 | Registration/date/status/contact filters; notification dialog | R `/applications/[id]` enrollment | Local retry-safe conversion exists; shortlist/confirmation mapping, legacy prerequisites, admission numbering and first-assessment policy require school acceptance. |
| Payment Receipt — second entry | `admission_mgnt/admision_exam` | V · 6/1 | Student/class/parent/contact/date; Postal Dispatch heading; no amount/mode in captured form | N/U | Do not invent an examination payment workflow from the route. Obtain redacted output and explanation. |

### Sibling Management — 3 routes

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Dashboard | `sibling_mgnt/home_sibling` | E404 · 0/0 | Not found | R family records; U dashboard | Sibling/family aggregates and intended legacy screen unavailable. |
| Add Sibling | `sibling_mgnt/add_sibling` | V · 2/1 | Two student selectors; family/sibling ID, admission number, class and Rank headings | B student family-link API | No complete sibling-link/rank operator workflow. Family linkage must not silently grant concessions or transfer credit. |
| Print List | `sibling_mgnt/print_sibling` | E404 · 0/0 | Not found | N/U | Family/sibling output definition and template required. |

### Fee Management — 15 routes

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Dashboard | `fee_mgnt/fee_dashbord` | T · — | Navigation stalled; stopped after timeout | R `/reports`, `/cashier`; U | Fee-dashboard metric definitions and performance unverified. No completed November record. |
| Manage Hostal | `fee_mgnt/manage_hostel` | V · 5/1 | Student, admission month/amount, monthly amount, remarks; assignment/deassignment history | R `/services`, fee ledger | Dated hostel charges exist; linked admission/monthly assignment UI, month applicability, cutoff and exact history need reconciliation. |
| Collect Fee | `fee_mgnt/collect_fee` | V · 3/0 | Admission/name/father/class search | R `/fees/collect`, `/fees/ledger` | Local quotes/payments/credit/receipts exist. Historical E20 describes the detail form; November did not execute search, period calculation or payment. Signed rules/layouts remain open. |
| Fee Receipt | `fee_mgnt/fee_receipt` | M · — | Withheld: historical timeout | R `/receipts`; U legacy index | Local receipt register/reprints exist; exact index, receipt series, templates and printer acceptance remain unverified. |
| Manage Collection | `fee_mgnt/fee_collection_detail` | V · 4/0 | Total/Date wise tabs; date/mode/collector filters | R `/reports`, `/cashier` | Collection dimensions and event-date semantics must reconcile; pending/current status is not historical settlement. |
| Fee Defaulter | `fee_mgnt/fee_defaulter` | V · 3/0 | Defaulter Detail/Reminder Receipt; class/month/amount filters | R `/reports` dues | Amount-threshold UI, through-month semantics and reminder output missing; no sends tested. |
| Fee Payment Details | `fee_mgnt/fee_payment_details` | V · 2/0 | New Software/Old Software tabs; class/admission filters | R `/statements`, `/receipts` | Historical import/source split and old-software drill-down not implemented. |
| Fee Dues | `fee_mgnt/fee_dues` | V · 1/0 | Class selector | R `/reports`, `/fees/ledger` | Local dues use current balances with due-date cutoff, **not** reconstructed historical balances. Legacy basis/output needs approval. |
| Manage Discount | `fee_mgnt/fee_discount` | V · 4/1 | Student/type/amount/remarks; assignment/deassignment history | N concession policy | Same-student credits and category fee rules are not individual concession assignments. Effective periods, stacking and revocation missing. |
| Struck-off Defaulters | `fee_mgnt/fee_struck_off_defaulters` | E404 · 0/0 | Not found | R lifecycle/dues; U output | Former-student debt survives locally, but dedicated report/filter specification missing. |
| Manage Transport Old | `fee_mgnt/fee_discount_tr` | V · 4/1 | Student/type/amount/remarks; assignment/deassignment history | R `/services`, `/transport` | Legacy manual transport amounts must map to dated assignments without duplicate billing; old-record lineage/editing missing. |
| Manage Fine | `fee_mgnt/fee_fine` | V · 4/1 | Student/type/amount/remarks; assignment/deassignment history | N fine assignment policy | Arbitrary fee-head creation is not fine assignment. Effective-period policy, waiver/approval and cancellation history missing. |
| Fee Deleted Receipt | `fee_mgnt/fee_del_receipt` | V · 0/1 | Receipt/admission/date/duration/mode/total/paid/balance/modify headings | R `/receipts`, `/finance/requests` | Retain original plus reversal/void events, never literal deletion. Deleted-register filters, reason/detail presentation and legacy balance effects require acceptance. |
| Allow App | `fee_mgnt/allow_app` | V · 3/1 | Student/date/remarks; assign/deassign/status history | N | App-access exception register missing; debt must not silently change. Parent/app client scope requires approval. |
| Reminder | `fee_mgnt/fee_reminder` | M · — | Withheld: potential notification side effects | N/U | Audience, templates, trigger and delivery semantics unverified; local simulation only if approved. |

### Store Mgmt. — 11 routes

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Dashboard | `store_mgnt/store_dashboard` | V · 0/1 | Products/alerts/groups/clusters, collection/receipt metrics; class-defaulter headings | R `/store`, `/reports/operations` | Daily/monthly collection, receipt and class-defaulter aggregates missing. |
| Manage Issue | `store_mgnt/store_issue` | V · 3/0 | Admission/name/class search | R `/store`, `/fees/collect` | Local stock-safe issue/selected payment allocation exists; legacy item selection, output and retry behavior unverified. |
| Manage Receipt | `store_mgnt/store_receipt` | V · 0/1 | Student/mode/detail/total/paid/balance/action headings | R `/receipts`, store issue history | Shared payment receipts are distinct from inventory stock receipts. School must approve store-specific numbering/layout and standalone collection equivalence. |
| Manage Collection | `store_mgnt/store_collection` | V · 5/0 | Total/Product tabs; dates and selectors | R `/reports` collections | Product/group/vendor collection attribution and complete legacy filters missing. |
| Manage Defaulter | `store_mgnt/store_defaulter` | V · 0/1 | Receipt/student/class/session/date/paid/balance headings | R `/store`, `/reports` dues | Issue-based outstanding exists; receipt-based report dimensions/output need mapping. |
| Manage Group | `store_mgnt/store_group` | V · 3/1 | ID/name/description and list | R `/store` | Creation/listing exists; complete edit/deactivate/history workflow missing. |
| Manage Product | `store_mgnt/store_product` | V · 2/1 | Group/vendor filters; cost, alert, quantity, remaining/add-quantity headings | R `/store` | Full master editing/filter parity and quantity-change history UI incomplete. Local stock movements, not editable balance overwrites, remain authoritative. |
| Manage Cluster | `store_mgnt/store_cluster` | V · 4/1 | Cluster/name/product/quantity; Order heading | R `/store` | Bundle creation exists; ordering and full membership edit/deactivate workflow incomplete. |
| Manage Vendor | `store_mgnt/store_vendor` | V · 11/1 | Vendor/contact-person contacts/addresses and bank/IFSC/UPI fields | R `/store` | Vendor persistence exists; full edit/deactivate UI and sensitive bank-field access need verification. No account values copied. |
| Print List | `store_mgnt/store_print` | V · 2/1 | Stock Alert/Product Updates; date selectors and stock headings | R `/reports/operations` | Stock/movement summaries exist; exact dated product-update detail and print templates missing. |
| Deleted Receipt | `store_mgnt/store_receipt_del` | V · 0/1 | Original financial headings plus Delete Date/Reason | R `/receipts`, store cancellation | Issue cancellation/stock restoration and payment reversal are separate operations. Combined deleted-store-receipt view and policy not complete. |

### Student Mgmt. — 7 routes

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Dashboard | `student_mgnt/student_dashboard` | V · 1/2 | School/student metrics and student/employee birthdays | R `/dashboard`, enrollment reports | Full demographic/operational/birthday aggregates missing; capped dashboard list lengths are not totals. |
| Student Detail | `student_mgnt/student_detail` | V · 3/0 | Admission/name/father/class search | R `/students`, `/students/[id]` | Local identity/family/enrollment profile is narrower; full demographics, parent particulars, medical/bank details, academic results and unified documents/history remain incomplete. |
| Manage Student | `student_mgnt/manage_student` | V · 0/2 | Active/Stuck-off lists; identity/contact/action and date headings | R registry/lifecycle screens | Local dated withdrawal/readmission preserves history. Exact legacy restore/strike-off consequences and operational filters need school reconciliation. |
| Edit Master | `student_mgnt/edit_master` | V · 1/0 | Class filter; dynamic edit grid blocked | B student/guardian edits; R imports | No full bulk-edit review/commit UI; imports must not be assumed to support arbitrary correction. Replace autosave with explicit audited save. |
| Student Filter | `student_mgnt/student_filter` | V · 21/0 | Class/category/gender/religion/admission-session/EWS/age filters; notification dialog | R `/students` basic search | Advanced demographic/age-as-of filters, missing profile fields, export and messaging audience workflow absent. |
| Generate Certificate | `student_mgnt/student_certificate` | V* · 26/5 | TC, Character, Fee, Event and two generic Certificate tabs; SLC/identity/result/dues/attendance/conduct/date controls | N certificate issuance | Receipt PDF support is not certificates. Numbering, authorized overrides, snapshots, cancellation/reprint and approved templates missing. |
| Print List | `student_mgnt/student_Print` | V · 3/0 | Class Details, EWS, General Detail, Students Update Detail, UDICE Detail, Cover/Student Profile, Id card | R enrollment reports | Profile/ID-card/UDICE/update-history outputs and exact class/EWS layouts missing. |

### Exam Management — 6 routes

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Dashboard | `exam_mgnt/exam_dashboard` | V · 0/1 | Class/scholastic/co-scholastic/Term I/II headings; some admission-style counters | N | No exam metrics or results model. Do not treat unrelated template counters as examination requirements. |
| Manage Marks | `exam_mgnt/manage_marks_student` | V · 2/0 | Scholostic Marks/Co-Scholostic Marks; two unlabeled selectors; Submit | N | Exam/class/subject roster, marks validation, grading, locking, correction and publication missing; dynamic grid not observed. |
| Manage Attendance | `exam_mgnt/manage_exam_att` | V · 2/0 | Attendance/Working Day tabs; two unlabeled selectors | N term/exam aggregates | Daily student attendance is not examination/term attendance. Calculation and working-day rules unknown. |
| Manage Height Weight | `exam_mgnt/Import_test_marks` | V · 2/0 | Manage Height Weight heading; two unlabeled selectors | N/U | Measurement units, dates, grid and import behavior unverified; no measurement history model. |
| Manage Datesheet | `exam_mgnt/exam_datesheet` | V · 7/1 | Class/test/subject/max marks/date/start/end time | N | Examination scheduling, validation/conflicts and printable datesheet missing. |
| Print List | `exam_mgnt/exam_print_list` | V · 2/0 | Award List, Loose sheet, Admit Card, Report Card, Green Sheet, UDISE Report; class/term | N | All six academic outputs, approved templates and school grading rules missing. No CBSE-compliance claim is established by these labels. |

### Application Management — 9 routes

This legacy group manages school-app content, **not** local admission Applications. No working parent/learning client was demonstrated.

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Dashboard | `app_mgnt/dashboard` | V · 3/1 | Generic profit/signup controls and customer/purchase/invoice headings | N/U | Generic marketing template content is not school functionality to reproduce. Confirm actual app metrics and audience. |
| Gallery | `app_mgnt/gallery` | V · 3/1 | Group/group name/image; group/cluster/name headings | N | Gallery grouping, media storage, ordering, edit/archive and access rules missing. |
| Syllabus | `app_mgnt/syllabus` | V · 3/1 | Group/name/image controls and list | N | Syllabus asset management missing; supported document types/class mapping unverified. |
| Callender | `app_mgnt/callender` | V · 3/1 | Group/name/image controls and list | N/U | Captured page is asset-based; do not assume full date-based event-calendar behavior. |
| Classroom | `app_mgnt/classroom` | E500 · 0/0 | Server error | N/U | Intended classroom-app features unavailable; ordinary class masters are not an equivalent. |
| Diary | `app_mgnt/diary` | V · 6/1 | Class/student, title/message, Yes/No, document; date/time/given-by headings | N | Diary authoring, audience, attachments, visibility and parent-option semantics missing/unverified. |
| Online Class | `app_mgnt/online_class` | V · 9/1 | Student/Employee tabs; class/provider/link/Zoom ID/password/topic/date/time/subject | N | Meeting-link scheduling and audience registers missing. No conferencing API/session execution demonstrated; protect any future meeting secrets. |
| Online Exam | `app_mgnt/online_exam` | V · 3/0 | Manage Exam/Manage Question; Code11/Name/Order controls | N/U | Question fields, delivery, attempts, scoring and proctoring not established. Do not invent a full online-exam engine. |
| Courses | `app_mgnt/online_courses` | V · 3/1 | Add/view Courses; class/subject/description; Manage Admission Exam heading | N/U | Course-entry metadata observed; enrollments, lessons and learning-platform behavior unverified. |

### Time Table — 3 routes

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Manage Time Slot | `time_table/add_time_slot` | V · 1/1 | Slot name; Active Count/Action headings | N | Time-slot masters and actual period/start/end configuration unknown. |
| Manage Time Table | `time_table/add_time_table` | V · 3/1 | Class/time-slot/working-day controls; class/action list | N | Class/teacher/room schedules, conflict checks and complete grid missing. Class-teacher assignment is not a timetable. |
| Manage Arrangement | `time_table/add_arrangement` | V · 1/0 | Select Date; Submit | N/U | Substitution grid, teacher availability and approval rules unverified/missing. |

### Communication Mgmt. — 9 routes

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Dashboard | `com_mgnt/send_dashboard` | V* · 0/0 | Channel balance/validity headings and PHP errors | N | Provider/channel dashboard absent; no live credit or credentials retained. |
| Announcements | `com_mgnt/mail_box` | V · 12/0 | Selected Student, EWS, Complete Class, Complete Class (Not EWS); message/channel/class controls | N | Audience preview, templates, drafts, deduplication and delivery logs missing. Local approval-count notification is not bulk messaging. |
| WhatsApp Chat | `com_mgnt/whatsapp` | M · — | Withheld: possible side effects | N/U | Chat/provider/session functionality unverified. |
| Mail Box | `com_mgnt/mail_box_view` | V* · 0/0 | Mailbox heading and PHP errors | N/U | Inbox/message detail behavior not established. |
| SMS Log | `com_mgnt/send_sms` | M · — | Withheld: possible send endpoint | N/U | Audience, statuses, delivery evidence and retries unverified. |
| Voice Call Log | `com_mgnt/voice_call` | M · — | Withheld: possible call endpoint | N/U | Call delivery/provider behavior unverified. |
| WhatsApp Log | `com_mgnt/send_whatsapp` | M · — | Withheld: possible send endpoint | N/U | Channel-specific history, errors and retry semantics unverified. |
| Email Log | `com_mgnt/send_email` | M · — | Withheld: possible send endpoint | N/U | Email history, attachments, delivery/bounce semantics unverified. |
| Notification Log | `com_mgnt/send_notification` | M · — | Withheld: possible send endpoint | N/U | App/push audience and delivery behavior unverified. |

### Transport Mgmt. — 5 routes

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Dashboard | `transport_mgnt/dashboard` | E404 · 0/0 | Not found | R `/transport`; U dashboard | Dedicated transport aggregates and intended legacy dashboard unknown. |
| Allocate Transport | `transport_mgnt/manage_students` | V · 3/0 | Admission/name/father/class search | R `/transport`, `/services` | Dated capacity-checked allocation/end history exists; full legacy grid/filters, price changes and rerouting acceptance remain. |
| Transport Detail | `transport_mgnt/transport_detail` | V · 6/1 | Record name/bus number/two drivers and phones | R `/transport` | Creation/listing exists; complete edit/deactivate and driver history workflow missing. |
| Edit Master | `transport_mgnt/transport_detail_edit` | V · 1/0 | Route selector; dynamic grid blocked | N bulk editing; R masters/imports | No complete route/vehicle allocation bulk-correction workflow; do not overwrite dated billing history. |
| Print List | `transport_mgnt/print_list` | V · 5/0 | Route List, vehicle Sheet, Bus Pass; route/sub-route/class/month/vehicle | R `/transport`, reports API | Dated lists exist; sub-route hierarchy, full filter/export coverage and bus-pass/vehicle-sheet templates missing. |

### Finance Mgmt. — 6 routes

Fee-counter approvals, cash movements and the balanced demo journal do **not** constitute the full school-finance module.

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Dashboard | `finance_mgnt/finance_dashboard` | V · 0/1 | School/other account and voucher metrics; voucher list | N; R `/reports` journal only | Chart-of-accounts and school voucher dashboard missing. |
| Deleted Voucher | `finance_mgnt/dvoucher` | V · 0/1 | Voucher/accounts/amount/generated/deleted detail/by headings | N | No general voucher cancellation/reversal register. Preserve posted history rather than reproducing hard deletion. |
| Account Group | `finance_mgnt/account_group` | V · 3/1 | Type/name/remarks; account list | N | Configurable school accounts/groups, opening balances and authorities missing. |
| Manage Income | `finance_mgnt/voucher` | V · 7/1 | From/beneficiary/date/amount/handed-to/reference/attachment; voucher history | N | Non-fee school income vouchers and their receipt/journal linkage missing. No automatic legacy linkage verified. |
| Manage Expense | `finance_mgnt/ledger` | V · 7/1 | Expense type/head/date/amount/person-shop/description/attachment; voucher history | N; R cashier cash expenses only | General bank/cash expenses, beneficiaries, attachments and voucher policy missing. Cashier movements are not the full expense ledger. |
| Print List | `finance_mgnt/cash_book` | V · 3/0 | Day Book, Expense, Account, Income reports; dates/beneficiary | N; R demo journal/close | All school-finance report definitions, account reconciliation and print layouts missing. |

### Employee Mgmt. — 5 routes

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Dashboard | `employee_mgnt/emp_dashboard` | E404 · 0/0 | Not found | N/U | Employee aggregates and intended legacy dashboard unavailable. |
| Add Employee | `employee_mgnt/add_emp` | V · 24/0 | Employee code/type/department, personal/parent/contact details, joining/designation/emergency contacts, addresses, note/qualification/experience | N; R `/users` login accounts only | Employee profile/persistence, employment history and documents missing. A login User is not an employee record. |
| Employee Directory | `employee_mgnt/emp_list` | V · 3/0 | Code/name/user-type filters | N | Staff directory/detail and profile search missing. |
| Manage Employee | `employee_mgnt/manage_employee` | V · 0/2 | Active/Stuck-off; employee/type/contact and date headings | N; R user deactivation only | Dated employment lifecycle distinct from login access; reasons/history/rehire missing. |
| Edit Master | `employee_mgnt/edit_master_emp` | V · 1/0 | User-type selector; dynamic grid blocked | N | Employee bulk-edit review/audit and import mapping missing. |

### Manual Attendance — 4 routes

| Legacy page | Legacy route | Evidence · F/T | Captured structure | Local coverage | Remaining gap |
|---|---|---|---|---|---|
| Dashboard | `attendance/att_dashboard` | V · 0/0 | Student/employee present and overview headings | R `/attendance` student scope | Whole-school and employee aggregates missing; placeholder/default counts must not imply submitted attendance. |
| Mark Attendance | `attendance/mark_attendance` | V · 3/0 | Student Attendance/Employee Attendance; date/class/user selectors | R `/attendance`, `/attendance/corrections` students; N employees | Teacher-scoped daily student submissions/corrections exist. Employee attendance, employee scopes and status/holiday rules missing. |
| Attendance Overview | `attendance/view_attendance` | V · 1/0 | Date-from selector; overview heading | R student daily retrieval | Date-range/class/employee overview and correction-aware summaries incomplete. |
| Report | `attendance/attendance_report` | V · 4/0 | Class Overview, Student Report, User Overview, Employee Report; date/class/user selectors | R daily student API; N full report suite | All four formatted reports, working-day denominators and employee totals require implementation/acceptance. |

**Coverage reconciliation:** 1 + 15 + 11 + 7 + 3 + 15 + 11 + 7 + 6 + 9 + 3 + 9 + 5 + 6 + 5 + 4 = **117**. All 108 captures are represented. The nine uncaptured entries are one T and eight M; 94 V + 3 V* + 7 E404 + 4 E500 + 1 T + 8 M = 117.

## 4. Cross-cutting field and workflow gaps

### Registration and Student 360

The legacy registration exposes 47 controls, including repeated salutation/name controls and Yes/No options. The local Application has a smaller applicant/guardian model. Adding UI-only inputs would not establish parity: fields must survive draft/save, approval, enrollment, later profile edits, authorized exports and relevant document snapshots.

| Legacy field group observed | Local coverage / missing detail |
|---|---|
| Session, source, next calling date, meeting date/time, student name, applied class, DOB, gender | Session/source/follow-up/name/grade/DOB/gender exist; structured meetings and multi-event follow-up history missing. |
| Student Aadhaar, place of birth, category, religion, mother tongue, blood group | Dedicated fields/master references missing. EWS and feeCategory are not interchangeable with demographic category. Sensitive identification fields need an explicit collection/access/retention decision. |
| Primary contact for SMS/voice/WhatsApp and email | One primary guardian contact exists; separate communication preferences, recipients and channels missing. |
| Previous school, reason for leaving previous school, medical history | Previous-school text exists; structured leaving reason and protected medical history missing. |
| Bank account number, bank name, IFSC | Student-bank fields missing; do not collect real account details in local fixtures. |
| Sibling admission reference | Family records/link API exist; validated intake linking, rank and complete UI missing. |
| Separate father and mother salutations/names, Aadhaar/contact/qualification/occupation/annual income | Current intake uses one guardian; separate complete parent particulars missing. Generic Guardian rows do not store these additional details. |
| Guardian Yes/No, salutation/name/Aadhaar/contact | Generic Guardian rows exist; conditional intake and detailed guardian particulars missing. Some legacy internal input names conflict with displayed labels; map by approved meaning, not by name alone. |
| Current/permanent address and same-address option | Address persistence exists; conversion/edit/export continuity still needs tests. |
| Documents Upload heading | Existing private-upload adapter/checklist is related; uploads were not exercised. Production storage and the school's document checklist remain release gates. |

### Certificates, examinations and printed outputs

- TC/SLC structure captures admission/identity/nationality/category, parent names, first-admission date/class, DOB, last class/examination/result, subjects, promotion eligibility, fee-paid-through month, concessions, working days/present days, activities, conduct, application/issue dates, leaving reason and remarks. Generic Certificate tab meanings need school confirmation.
- A fee certificate must derive from defined ledger/payment periods, not simply a current balance or a handwritten paid-through value. Academic result/working-day data cannot be fabricated to fill a document.
- Exam settings expose terms, tests/max marks, term-test and co-scholastic mappings. Marks grids, grade calculations, absent handling, rounding, locking, correction rights and publication are **unverified**.
- Required print families visible in navigation include student/ID outputs, sibling lists, transport bus passes/vehicle sheets, store stock/update lists, academic award/admit/report/green/UDISE outputs, and school-finance books. Receipt PDFs alone do not satisfy them.
- Redacted school-approved templates and expected outputs are needed. Print previews must not issue numbered documents; final issue must retain an immutable snapshot, authorization and reprint/cancellation history.

### Global shell and security

- Historical E01 records menu filtering, global search, school/session controls, theme/layout/fullscreen, browser print, translation, account lock and logout. November navigation inventory is complete, but these global interactions were not exercised.
- Local role-aware/mobile navigation and logout exist. There is no equivalent complete global search, configurable display/translation/lock workflow, or school switcher. The approved single-school boundary remains in place. The staff shell shows the saved school name and current academic session.
- Keep secure staff password resets, hashed credentials, explicit save/review and API authorization. Do not clone exposed password lists, HTML error output, dangerous GET actions, autosave side effects or financial hard deletion.

## 5. Unavailable evidence and existing scope conflicts

### Error and withheld pages

The E404/E500/V*/T/M rows above are the complete exception register for this review. The seven not-found pages, four server-error pages and three PHP-error pages are point-in-time findings, not proof of a permanent outage or absence of school usage. No attempts were made to repair the legacy site.

The stalled route was `fee_mgnt/fee_dashbord`; the browser reported `os error 10060` / `page_wedged`. Loading was stopped and the read-only guard checked before continuing elsewhere. `fee_mgnt/fee_receipt` was withheld because of earlier timeouts. Reminder/chat/send-labelled communication routes were withheld because navigation could have consequences. Do not work around these restrictions on production.

### Scope reconciliation — confirmed by the user on 14 November 2026

| Existing contract | Conflict / confirmation needed |
|---|---|
| Internal staff ERP; no parent online portal or payment gateway (`PAY-07` excluded) | User retained both exclusions. Staff-side gallery/diary/access administration does not authorize a public parent client or real payment integration. |
| Exams, expanded HR/attendance, timetables and external automations deferred | User approved all observed module groups and the proposed module boundaries/build order for local implementation. Payroll/leave/accounting sync remain unverified proposals, not automatically added features. |
| Certificates depend on supplied approved templates | Include the module, but retain approval/output gates; do not invent official forms or school signatures. |
| Four fixed roles; Teacher classroom scope; finance/account hierarchy restrictions | Retained. The user resolved an older PRD/newer README conflict: Superadmin may create Admin, Accountant and Teacher accounts; managing existing Admin accounts remains Superadmin-only, with no second Superadmin. A configurable matrix must not expand role ceilings. |
| Synthetic local data; no real messages, transactions, provider calls or production configuration | User chose local simulation with synthetic recipients and clearly labelled simulated/not-delivered outcomes. Real provider activation requires separate authorization and sandbox evidence. |
| Signed fee and lifecycle rules required | Local defaults and historical displayed rates are not financial approval. Concession/fine stacking, cutoff/proration, arrears, cheque/bounce treatment and document clearance remain open. |

## 6. What is required to establish functional parity

1. The user approved the module boundaries/build order in [capability-map.md](capability-map.md) and reconciled the exclusions above. Identify school owners and review the individual module specifications, starting with `SPEC-platform.md`.
2. For unavailable/dynamic behavior, obtain an isolated staging copy or school-provided redacted demonstrations, blank forms, expected report samples and configuration/export specifications. Never exercise write workflows on the existing website.
3. Specify each approved module with its fields, operations, state transitions, permissions, dependencies, numbering, reporting basis and failure/retry rules. Mark unavailable behavior as an open question, not guessed legacy functionality.
4. Implement thin local UI/API/persistence slices using synthetic fixtures; preserve existing code and financial/history invariants. A menu item, static placeholder, mock-only success, or unrelated feature is not completion.
5. Verify locally: permission/validation/duplicate/concurrency cases, end-to-end record persistence, reports and output snapshots, reload/retry behavior, and correction/cancellation history. Integration tests require a fresh disposable database/schema, never the seeded demo or production database.
6. Reconcile every approved row to a passing acceptance scenario or an explicitly school-approved exclusion. Record physical printer/UAT results separately; source inspection and historical tests cannot certify them.

The next action is **review of the platform module specification**, not a production write, deployment, or claim that all features have been reproduced.
