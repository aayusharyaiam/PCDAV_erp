# Documentation tools

**Documentation revision:** 0.8 — 14 November 2026. The existing Markdown/Word management report remains the **30 October snapshot**, covering Priority 0 technical implementations, school requirements and earlier priorities. It was not regenerated in this parity documentation pass. The November scope approvals and draft platform review gate are in [PROGRESS.md](../PROGRESS.md), [legacy-parity-audit.md](../legacy-parity-audit.md), [capability-map.md](../capability-map.md) and [SPEC-platform.md](../SPEC-platform.md); these supersede earlier observed-module deferrals, not financial/template/production gates.

Install dependencies, regenerate the Word report, and validate the package from the repository root:

```bash
npm --prefix tools install
npm --prefix tools run build-school-report
python3 tools/validate-school-report.py
```

The generator reads `school-review-report.md` and writes `PCDAV_school_ERP_school_review_report.docx`. Edit the Markdown source first, then regenerate and commit both files together. The report contains no live credentials or student records. It is a management artifact, not the application's current-status payment receipt PDF feature; the demo PDF worker is documented separately.

`validate-school-report.py` uses Python's standard library to check ZIP integrity, required Office Open XML parts, XML parsing, internal relationship targets and the presence of every non-formatting source-text fragment. It does not establish visual rendering, pagination or printer readiness. Open the result in Word/LibreOffice for visual approval when that application is available; do not treat an earlier Word-opening check as validation of a newly generated revision.

Application verification and the next review gate are recorded in `PROGRESS.md`; the November audit did not rerun application tests. Root PRD/design/TRD documents and the approved capability map define the local initiative; older roadmap/report and reference values remain historical evidence. Parent portals/gateways remain excluded, and future external effects must use synthetic, explicitly simulated/not-delivered outcomes. Never regenerate a report from live records, expose credentials or modify the existing website.
