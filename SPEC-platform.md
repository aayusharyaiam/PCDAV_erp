# Specification: platform foundation for local legacy parity

**Module ID:** `platform`

**Date:** 14 November 2026

**Status:** draft for user review — initiative scope is approved, **this specification is not yet approved**. No platform expansion has been implemented.

**Initiative index:** [capability-map.md](capability-map.md)

**Contracts:** [prd.md](prd.md), [trd.md](trd.md), [design.md](design.md)

**Evidence:** [legacy-parity-audit.md](legacy-parity-audit.md), Manage School and global-shell findings.

## 1. Objective and assumptions

Give authorized internal staff a complete, safe foundation for the approved local ERP expansion: school identity/branding, reusable configuration masters, staff access administration, navigation/search and display context. Reuse existing authentication, school scope, audit and storage abstractions; do not replace working admissions or financial workflows.

Assumptions surfaced before drafting:

- Keep the existing NestJS/Prisma/PostgreSQL backend and Next.js/React/TypeScript frontend; no new UI framework, external service or repository restructure.
- One school, one Superadmin, four fixed security roles. The user confirmed Superadmin can create Admin, Accountant and Teacher accounts; only Superadmin manages existing Admin accounts.
- All work/testing is local and synthetic. Parent portals/gateways stay excluded. External integrations use explicitly simulated/not-delivered results with no provider/device/payment/conferencing calls.
- Parity concerns approved operations and persisted behavior, not PHP URL spelling, visual defects, exposed passwords, dangerous GET actions or copied live records.
- Historical document snapshots, financial command recovery, school boundaries and Teacher classroom scope must not change as a side effect of platform work.

## 2. Baseline and ownership

| Area | Existing source / observed evidence | Platform responsibility |
|---|---|---|
| Staff identity | `backend/src/auth.ts`, `auth.controller.ts`, `users.controller.ts`; `/users` and `/change-password` | Preserve cookie/CSRF protocol, role/account lifecycle and secure resets; add bounded access administration without widening role ceilings. |
| School settings | `School` and `SchoolDto`; `academic.controller.ts` exposes school GET/PATCH | Complete an operator settings screen and additive branding/configuration persistence. |
| General settings | Eleven legacy tabs in `admin_setting/manage_user` | Shared catalog definitions, values, usage tags, controlled edits/deactivation and history; not employee profiles or student demographics themselves. |
| Access rights | Legacy Manage/Assign Access with view/add/edit/delete/menu-order headings | Capability catalog, safe profiles/assignments and registered navigation metadata; never arbitrary roles or executable URLs. |
| School shell | Hard-coded school/session text in `frontend/src/components/AppShell.tsx` | Dynamic identity, context host, menu filtering/order, authorized search and local display controls. |
| Files/audit | `documents.controller.ts` Storage, `db.ts` audit, `audit.controller.ts` | Private branding assets and configuration audit using existing boundaries; no public upload roots or new external storage activation. |

Academic sessions/classes/subjects/working days belong to `academic-setup`; fee/official/exam/transport settings belong to their mapped modules. Student/app Login Settings, app-access exceptions and messaging/provider settings are not staff account administration. Error pages remain evidence gaps, not invented platform features.

The platform defines extension contracts for navigation, context and search. Domain modules implement/register adapters against these contracts; platform code must not import domain business services. This preserves the approved dependency direction. Existing implemented domains may be connected through the application composition root, without requiring unimplemented modules to exist.

## 3. Functional requirements

| ID | Requirement | Acceptance condition |
|---|---|---|
| PLAT-01 | School identity/contact settings | Admin/Superadmin can load, review, save and reload name, detail, address, phone, email and website. Stale edits conflict. All changes are school-scoped and audited. |
| PLAT-02 | Branding and output configuration | Store a private logo, letterhead gap and separate A4/fee/store/transport/miscellaneous text headers. Preview consumes no admission/receipt/certificate number and posts no financial event. Old issued snapshots remain unchanged. |
| PLAT-03 | Shared masters | All eleven observed catalogs support authorized list/search/create/edit/deactivate and stable order. Duplicate codes/names are rejected within their school/catalog; historical references remain readable. |
| PLAT-04 | Safe access profiles | View a registered capability matrix, create/edit/assign profiles within fixed role ceilings and enforce changes in the API. Revocation takes effect for affected sessions; menu visibility alone never authorizes access. |
| PLAT-05 | Staff-account regression | Keep all three non-Superadmin roles creatable by Superadmin/Admin. Only Superadmin manages existing Admins. No second Superadmin, self-role escalation, password export or hard deletion of historically active accounts. |
| PLAT-06 | Dynamic school/session shell | School identity comes from authorized data. The session-context adapter displays current/historical context explicitly; selecting a historical view does not update the school default, execute promotion or alter a financial recovery intent. |
| PLAT-07 | Navigation and global lookup | Permission-filtered grouped menus have search/filter and controlled order. Global lookup initially connects actual student, application and staff-user providers, each enforcing its existing data scope. Future providers register only after implementation. |
| PLAT-08 | Local display controls | Expand/collapse navigation, light/dark/system appearance, density, fullscreen, ordinary browser print and local interface-language preference work with keyboard controls. No browser translation service receives school data. |
| PLAT-09 | Lock/sign-out | A lock action uses server-side logout and requires sign-in again; a visual overlay is not a security lock. No stored password is used for unlock. An uncertain logout must say it is unconfirmed and hide cached data, not claim server revocation. |
| PLAT-10 | Audit, errors and recovery | Settings/master/access changes preserve actor/time/reason/before/after as appropriate. Validation, stale state, unavailable backend and forbidden access have distinct recoverable states. No internal errors, secret values or false saved/delivered messages. |

### School and branding fields

- Preserve existing `name`, `address`, `phone`, `email`, `admissionPrefix`, `nextAdmission`, `timezone` and `version` response meanings. `nextAdmission` is read-only; this module cannot reset/reuse identity or financial sequences. Timezone/currency stay Asia/Kolkata/INR; changing financial date policy requires separate approval.
- Add school detail and website as optional fields. A non-empty email must be valid; website is an optional HTTPS link rendered as text/link, never fetched by the server for previews or imports.
- Branding is independently versioned: logo asset reference, plain multiline headers for the five observed output families, and letterhead gap. Proposed gap unit is millimetres, range 0–80; this is a reviewed replacement setting, not an observed legacy unit.
- Logo uploads accept matching-content PNG/JPEG only, maximum 5 MiB using the existing upload size ceiling. Reject SVG, HTML, executable/polyglot content and spoofed MIME types; bounded decoding/resource checks belong in the implementation review. Missing logo uses a text initial, not a generated or downloaded asset.
- Header content is escaped text, not arbitrary HTML/scripts. Branding preview must identify itself as a preview; downstream issued documents consume a version/snapshot rather than rendering old documents against mutable current settings.
- The legacy Software/App Upload Location controls become safe adapter-status displays. Do not accept arbitrary filesystem paths, public bucket URLs or provider credentials in the operator form. Use local private storage for this initiative; real S3 activation remains a separate gate.
- The default-session control links to the academic module's explicit administrative operation; it is not the shell's view-context selector.

### General-master catalogs

The catalog IDs are stable: `employee-type` (legacy User Type), `department`, `designation`, `salutation`, `gender`, `marital-status`, `category`, `religion`, `blood-group`, `house`, and `enquiry-source`.

Each value has an opaque ID, school, catalog, immutable code, display name, active flag, sort order and version. Salutation/gender support separately defined usage tags for the observed “For” control. The actual three legacy option meanings were not captured; do not assume they mean Student/Employee/Both or import them by numeric index. Their approved mapping is an evidence gate. Employee-type “Login” semantics also require clarification; a metadata value must never itself grant authentication or privileges.

- Use synthetic catalog examples only; no live records or existing financial rates are seeded.
- Editing a label preserves its ID/code and references. Deactivation prevents new selection, but authorized historical views can resolve the retained value and mark it inactive.
- Department/designation/employment records remain employee-owned; platform does not create employee rows. Demographic category is distinct from EWS/fee category; catalog edits must not change concessions or billing.
- Existing text/enum values remain readable. Conversion to new master references requires the consuming module's reviewed migration, including unmatched-value exceptions; no silent rewrite of student gender or other existing data.

### Access and navigation

- Four immutable security roles remain `SUPERADMIN`, `ADMIN`, `ACCOUNTANT`, `TEACHER`. Employee types and named access profiles are not additional security roles.
- Effective access is the intersection of registered role ceiling, assigned profile and object scope. Without a custom profile, existing registered defaults apply. Unknown capability IDs are denied. New capabilities require an explicit approved role ceiling before activation.
- Superadmin retains full school operational authority and cannot be locked out of protected account/access management by a profile. Only Superadmin edits/assigns Admin-role profiles or manages an existing Admin. Admin may manage Accountant/Teacher profiles/accounts within their ceilings; no self-escalation.
- Teacher remains assigned-class-only, with no fee, unrelated-class, full staff-directory or sensitive family access. Accountant profiles cannot gain fee-plan publication, general configuration, school-finance approval or direct exceptional-payment authority.
- Profile updates/assignments require current version and reason; affected sessions are invalidated transactionally with audit. API guards and provider queries enforce restrictions, including requests through copied URLs and stale tabs.
- Use semantic actions such as view/create/update/deactivate/approve/print/export. A legacy Delete checkbox cannot enable financial/student hard deletion; downstream modules define cancellation/reversal workflows.
- Navigation entries use registered internal route IDs, fixed capability requirements and allowlisted icon keys. An operator may change labels/group order, not supply JavaScript, arbitrary HTML, external routes or weaker authorization.
- Preserve existing local deep links. Unimplemented modules remain visible in the Admin parity-status record if useful, but must not become clickable placeholder workflows or report success.

### Search, context and preferences

- Navigation search filters authorized menu labels locally. Global record search is distinct and bounded: 2–100 characters, at most 20 results per page/provider, allowlisted filters/sorts and deterministic pagination.
- Providers return minimal identity/reference/display context, not full records. Student results use admission number; application results distinguish pending applicants; staff results are Admin/Superadmin-only and contain no credentials.
- Search uses the provider's authoritative school/class/role checks. An unauthorized provider returns no records or counts; a failed provider is marked unavailable, not silently reported as zero. Out-of-order requests cannot replace newer search results.
- Session context is injected through an academic-provider interface. Shell context changes are read/view changes only; financial/student operations still validate their own explicit session and recovery state. A missing current session is shown explicitly, never replaced with a hard-coded year.
- Proposed platform interface languages are English and Hindi, with locally bundled labels and an explicit fallback. Future domains supply their own labels; do not claim all ERP content is translated by the first module.
- Persist only non-sensitive appearance/navigation preferences locally, namespaced by school/user. Do not store search records, passwords or new authentication tokens there. On sign-out/lock, clear display/search caches without discarding unresolved financial command intents needed for safe recovery after authorized reauthentication.
- Fullscreen/printing are user-initiated browser operations. Browser rejection/unavailability has a clear fallback; ordinary print must not issue an official numbered document or trigger messaging.

## 4. Provider interfaces and API contract

All API paths below are relative to `/api/v1`. Existing routes/response shapes stay compatible; new resources use camelCase fields, typed DTOs, scoped IDs and the existing `{ items, total, page, limit }` pagination convention. Existing full `PATCH /school` input stays valid; new optional fields are additive. New-resource PATCH changes only supplied fields and requires `version` plus a reason for administrative changes.

| Resource | Proposed operations / contract |
|---|---|
| `/school` | Existing GET/PATCH; school-owned identity/contact settings, existing version check and optional detail/website extension. Do not leak secrets or make sequence fields editable. |
| `/school/branding` | GET/PATCH typed `BrandingConfig`; Admin/Superadmin manage, other actors receive only minimal approved display fields through workspace data. |
| `/school/branding/assets` | POST multipart PNG/JPEG with stable `Idempotency-Key`; returns asset ID/approved metadata, never storage key/credential. Authorized GET by ID serves safe bytes with no-store/nosniff. |
| `/school/masters/:catalogId` | GET paginated values; POST typed creation; PATCH `/:id` for explicit edits/deactivation. Unknown catalogs are rejected; mutation is Admin/Superadmin-only. |
| `/access-capabilities` | GET registered capability IDs, ceilings and availability for authorized access administrators. No writable role enum or arbitrary endpoint-to-role mapping. |
| `/access-profiles` | GET/POST; PATCH `/:id` with version/reason. A profile contains role and allowlisted capability IDs; target-role management follows hierarchy. |
| `/users/:id/access-profile` | PATCH assignment/remove-custom-profile with user/profile version and reason. No role change or credential reset is implied. |
| `/workspace` | GET minimal authorized school display/context metadata and available navigation. No sequence, storage secret, full user table or unauthorized module counts. |
| `/workspace/preferences` | GET/PATCH the current actor's non-sensitive school-scoped navigation configuration; bounded registered route IDs only. Local appearance preferences need no administrative write. |
| `/search` | GET `q`, provider, page, limit and validated view context; calls registered authorized providers, returns minimal results and explicit availability. No persisted search index of sensitive fields in this module. |
| `/users`, `/auth/*`, `/audit` | Preserve existing routes/protocols and account rules. Extend audit filtering where needed without bypassing its Admin/Superadmin boundary. Lock invokes existing logout rather than inventing a plaintext unlock API. |

Representative boundary shapes (design contract, not implemented code):

```typescript
type WorkspaceRole = 'SUPERADMIN' | 'ADMIN' | 'ACCOUNTANT' | 'TEACHER';
type MasterValue = {
  id: string;
  catalogId: string;
  code: string;
  name: string;
  active: boolean;
  sortOrder: number;
  usageTagIds: string[];
  version: number;
};
type AccessProfile = {
  id: string;
  name: string;
  role: WorkspaceRole;
  capabilityIds: string[];
  active: boolean;
  version: number;
};
type BrandingConfig = {
  version: number;
  logoAssetId: string | null;
  letterheadGapMm: number;
  headers: Record<'a4' | 'fee' | 'store' | 'transport' | 'miscellaneous', string>;
};
type WorkspaceSearchItem = {
  id: string;
  providerId: string;
  reference: string;
  label: string;
  contextLabel: string;
  routeId: string;
};
```

Domain adapters implement registered search/context operations against the authenticated Actor; no caller-supplied school/role replaces it. Navigation resolvers accept only registered internal route IDs. Master-provider reads explicitly choose selectable active values or historical-value resolution; domain modules remain responsible for their own allowed usage and sensitive-field access.

Errors retain the existing `statusCode`, `message`, `requestId` envelope; additive machine `code`/field details may be introduced without replacing it. Use 400 for invalid input, 401 for unauthenticated, 403 for forbidden capability, 404 for inaccessible/missing scoped resources and 409 for stale/duplicate/conflicting state. Never expose another school's existence through lookup detail.

For new create/upload commands, persist a school/actor/operation/key request hash and result atomically: same key/payload replays the result, different payload or in-flight duplicate returns an explicit 409. No external operation occurs inside a retrying transaction. Versioned updates are not blindly retried: after uncertainty, refetch and reconcile the intended values; a stale 409 does not prove the first save failed. Retain local command evidence rather than using a short TTL or deleting user work.

## 5. Tech stack and project structure

Use installed/locked versions, not a package upgrade: package declarations currently target NestJS 10.4, Prisma 6.19.3, Next.js 15.5, React 19.1, TypeScript 5.7, Jest 29.7 and Playwright 1.58. The repository specifies Node.js 22.23.3. Declaration ranges are not proof of newly installed versions; preserve lockfiles and confirm at planning time.

| Location | Responsibility |
|---|---|
| `backend/src/` | Existing controllers/services/auth/DTOs and provider composition; proposed platform files follow adjacent naming, not a new service tree. |
| `backend/prisma/schema.prisma`, `backend/prisma/migrations/` | Reviewed additive school/branding/master/profile/configuration/command persistence and school-scoped constraints. Schema/migrations require plan approval. |
| `backend/test/` | Jest/Supertest/PostgreSQL acceptance, permission, concurrency and regression tests; dedicated platform tests are to be added during implementation. |
| `frontend/src/app/` | Existing `/users`, `/academic`, `/audit`, `/dashboard`; proposed `/settings/school`, `/settings/masters`, `/settings/access` within the current route convention. |
| `frontend/src/components/`, `frontend/src/lib/` | Existing AppShell/client plus typed platform forms/context/navigation adapters. |
| `frontend/tests/` | Playwright contracts and isolated real API/database platform flow; new cases do not replace existing regressions. |
| Project-root Markdown | This module specification, approved initiative map and progress/evidence record. No task plan is authorized by this draft. |

Do not rebuild existing user/student/financial data or drop tables. Proposed configuration storage is not authorization to add sensitive student/employee categories. Any data conversion gets an explicit reviewed expand/contract path; no `db push` or edits to applied migrations.

## 6. Commands

These are executable commands using existing tools; **none were run as application verification for this draft**. Working directory matters. Do not install dependencies or point tests at the seeded demo/production schema merely to run a command.

| Working directory | Command | Purpose |
|---|---|---|
| Repository root | `npm --prefix backend run db:local` | Existing optional local PostgreSQL helper; keep its process separate. It is not a disposable-test-schema provisioner. |
| Repository root | `npm --prefix backend run start:dev` | Existing local API; use synthetic local configuration. |
| Repository root | `npm --prefix frontend run dev` | Existing local frontend. |
| Repository root | `Invoke-RestMethod -Uri 'http://localhost:4000/health'` | Local readiness only; no legacy URL. |
| Repository root | `npm --prefix backend run build` | Backend build. |
| Repository root | `npm --prefix frontend run build` | Frontend production build. |
| `backend/` | `npx --no-install prisma validate --schema prisma/schema.prisma` | Validate schema without installing a new Prisma version. |
| `frontend/` | `npx --no-install tsc --noEmit --project tsconfig.json` | App TypeScript check. |
| `frontend/` | `npx --no-install tsc --noEmit --project tests/tsconfig.json` | Test TypeScript check. |
| Repository root | `npm --prefix frontend run test:e2e -- tests/levels-1-2.spec.ts tests/level-4-contracts.spec.ts --workers=1` | Existing browser contracts; require a local preview URL. Not proof of database persistence. |
| Repository root | `git diff --check` | Diff whitespace check. |

Before PostgreSQL tests, separately provision an **owned, fresh, empty local test schema** with a unique `pcdav_test_` prefix and set `PCDAV_TEST_DATABASE_URL` to its connection URL. Never seed the normal demo into it. The following PowerShell guard rejects non-local targets/default schemas but does not itself prove emptiness or ownership:

```powershell
if (-not $env:PCDAV_TEST_DATABASE_URL) {
  throw 'Provide the verified disposable test-schema URL first.'
}
$testUrl = [Uri]$env:PCDAV_TEST_DATABASE_URL
if ($testUrl.Host -notin @('localhost', '127.0.0.1', '::1', '[::1]')) {
  throw 'Database tests require a local disposable target.'
}
if ($testUrl.Query -notmatch '(?:^\?|&)schema=pcdav_test_[a-z0-9_]+(?:&|$)') {
  throw 'Use an owned, fresh pcdav_test_ schema; never the demo/default schema.'
}
$env:DATABASE_URL = $env:PCDAV_TEST_DATABASE_URL
npm --prefix backend run db:migrate
if ($LASTEXITCODE -ne 0) { throw 'Test migrations failed; do not start tests.' }
npm --prefix backend test -- --runTestsByPath test/workflows.spec.ts
if ($LASTEXITCODE -ne 0) { throw 'Focused regression failed.' }
npm --prefix backend test -- --runInBand
```

The new platform test paths/fixtures will be specified in the reviewed plan; they do not exist yet. Real browser persistence tests require a separate local API process configured to that disposable schema and synthetic actors; do not change the already-running demo API's database underneath it. Existing financial tests may perform cleanup of their fixture rows, which is another reason to require disposal/ownership.

`frontend/package.json` declares a legacy `next lint` script but the current project notes say standalone lint is unconfigured. Do not report lint as passing; toolchain/lint configuration changes require explicit review. Builds/typechecks/tests remain mandatory, not replacements for an absent lint gate.

## 7. Code style and UI requirements

Follow existing TypeScript strict mode, explicit Nest DTO validation/decorators, camelCase fields, PascalCase types/classes, kebab-case file/module IDs and established CSS tokens. Keep new functions legible rather than copying densely compressed JSX. Controllers validate/authorize; services own rules and transactions; the UI owns presentation, not security policy.

Representative DTO style:

```typescript
export class MasterEditDto {
  @IsInt() @Min(1) version!: number;
  @IsOptional() @IsString() @Length(1, 100) name?: string;
  @IsOptional() @IsBoolean() active?: boolean;
  @IsString() @Length(3, 500) reason!: string;
}
```

Use explicit typed wire shapes and parameterized Prisma queries; do not add `any`, ignore directives, disabled checks or raw `innerHTML` to bypass errors. Existing helpers may be extended compatibly rather than introducing unrelated abstractions.

Match `design.md`'s office-workspace hierarchy. All forms have persistent labels, keyboard navigation, visible focus, field-linked errors and explicit Save/Cancel/review; permissions are explained, not represented by disabled unlabeled checkboxes. Target WCAG 2.2 AA for new screens, accessible light/dark contrast and usable layouts at 360, 768 and 1280 px widths. Mobile navigation/dialogs manage focus and Escape; reduced motion is respected. No decorative dashboard counter may be generated from a capped list length.

## 8. Testing strategy and threat model

Use Jest/Supertest with real isolated PostgreSQL for persistence/authorization and Playwright for browser behavior. Unit tests cover master normalization, capability intersections, navigation allowlists, header rendering and request hashes. Mocked browser contracts cover error/permission states; an unmocked local browser/API/database flow must prove saves survive reload and audits/constraints really apply.

Every PLAT requirement requires positive and failure/abuse scenarios. Critical security decisions must be exercised for all four roles and a foreign-school actor, including altered IDs, stale sessions/profiles, missing CSRF/origin, unknown capabilities and tampered browser storage. No repository-wide numeric coverage floor is currently configured; a focused measured coverage threshold belongs in the reviewed plan. Never replace exercised permission/transaction cases with mocked success or delete regressions to meet a percentage.

| Trust boundary / asset | Abuse case | Required verification |
|---|---|---|
| Browser → settings/access API | Forged school/role, self-escalation or copied URL | Scope derives from authenticated Actor; role ceilings and target-account hierarchy deny the request. |
| Upload/header → storage/rendering | MIME spoof, oversized image, HTML/script, path/URL injection | Content/size/decoded-resource checks, escaped text, private server-generated storage identity; no server fetch of submitted URLs. |
| Search providers → browser | Teacher enumerates another class or obtains guardian/finance data | Minimal authorized provider output, no unauthorized counts, no record caching in localStorage. |
| Concurrent settings/profile writes | Lost update, replayed upload or audit missing after failure | Version conflict/idempotency tests and one transaction for committed config/access/audit; no partial success. |
| View context → existing financial command recovery | Session/display switch drops an uncertain payment and permits new collection | Existing frozen recovery identity remains intact; platform preferences never rewrite/post domain commands. |
| Local configuration → external adapter | Simulated UI accidentally calls a real provider/S3/device | Local adapter assertions and captured egress show no external request; unsupported real configuration fails closed. |
| Logout → cached/stale tab | Visual lock leaves authenticated data accessible | Confirmed server revocation, fresh sign-in requirement, cleared display data and explicit uncertainty handling. |

Run existing backend financial/attendance/lifecycle regressions and frontend payment-recovery contracts after integration. Capture console/network errors and screenshots for new-screen states using only local URLs. Do not open production to validate a failing local test.

## 9. Boundaries

**Always:** preserve user work and existing contracts; validate/authorize every new input; use reviewed additive migrations, school-scoped constraints, explicit saves, version checks, atomic audit and synthetic fixtures; record unavailable evidence; keep simulations visibly separate from real success.

**Ask first:** approve this specification, then its plan/tasks; approve schema changes, new upload/auth flows, dependencies, permission-ceiling changes, CORS/rate-limit/lint/CI changes, new sensitive data and real integrations. A module-map approval is not approval of all these implementation decisions.

**Never:** alter the existing website; reuse its credentials/data/settings; submit live writes or send messages; activate gateways/parent clients; expose/export passwords, upload roots or provider secrets; hard-delete enrolled/posted history; reset user changes; overwrite unresolved financial intents; drop/reseed the demo schema; change applied migrations; call placeholders complete.

## 10. Completion and evidence gates

Platform completion requires every PLAT-01–PLAT-10 acceptance scenario to pass locally, with saved/reloaded state, version/concurrency cases, all-role/foreign-school denials, authenticated asset handling and no external egress. Existing application builds/typechecks/regressions must still pass. Update the parity matrix only for verified slices; completion of platform does not mark examinations, employee profiles, certificates, messaging or all 117 legacy routes complete.

Open school-evidence questions:

1. What do the legacy salutation/gender “For” options and employee-type “Login” flag mean? Required before claiming faithful dependent-master behavior; do not invent role mappings.
2. What legal/display name, logo and letterhead/header layouts should be used? Proposed gap units/plain-text headers are replacement choices; official output and physical-printer approval remain separate gates.
3. Are additional platform UI languages required beyond proposed English/Hindi? No live translation service is authorized.

These questions do not authorize production inspection or fabricated data. Clearly synthetic configuration can support local development; affected behavior/output cannot be labelled school-approved until evidence is supplied.

**Review gate:** approve this specification or request changes. Only after approval in a later turn may its implementation plan/tasks be written; implementation requires the subsequent reviewed plan. No application features or schema changes are delivered by this document.
