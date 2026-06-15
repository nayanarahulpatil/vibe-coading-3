# Feature: CSV Export

**Feature ID:** F-06
**Priority:** 6 (Export — depends on data existing from CRUD features)
**KPI Refs:** KPI-17, KPI-18, KPI-19, KPI-20, KPI-21

---

## Purpose

Allow the user to export all stored expense entries as a downloadable `.csv` file with a single button click. Enables freelancers to share expense records with clients, accountants, or import into spreadsheet software.

---

## User Stories

* **US-14:** As a freelancer, I want to download all my expenses as a CSV file so I can share records with my accountant.
* **US-15:** As a user, I want the CSV to include all entries with correct columns so I can open it in Excel without reformatting.
* **US-16:** As a user, I want to be told if there's nothing to export so I don't get an empty file.

---

## Functional Requirements

| ID | Requirement |
| --- | --- |
| FR-32 | Render an "Export CSV" button visible on the main dashboard. |
| FR-33 | On click, read all entries via `getExpenses()`. |
| FR-34 | If entries array is empty, show alert: "No expenses to export." and do not generate a file. |
| FR-35 | If entries exist, serialise to CSV format with header row: `date,category,amount`. |
| FR-36 | Each data row: `YYYY-MM-DD,CategoryName,Amount` (amount with 2 decimal places). |
| FR-37 | Trigger browser file download with filename: `expensesnap_export_YYYY-MM-DD.csv`. |
| FR-38 | Download must initiate within ≤ 500ms of button click (KPI-21). |

---

## Validation Rules

| Rule | Detail |
| --- | --- |
| Completeness | CSV row count must equal `getExpenses().length` — 0 missing entries (KPI-17). |
| Column accuracy | Header must be exactly `date,category,amount` — no extra/missing columns (KPI-18). |
| Value integrity | Amount values must not have rounding errors. Date format must be `YYYY-MM-DD`. Category must match stored value exactly (KPI-19). |
| CSV escaping | If category contains commas or quotes, wrap in double quotes per RFC 4180. |

---

## Edge Cases

* **Zero entries:** Alert "No expenses to export." — no file download triggered (KPI-20).
* **Category with comma (e.g., "Food, Drinks"):** Value wrapped in double quotes in CSV output.
* **Category with double quote (e.g., `She said "yes"`):** Escaped as `""` per CSV standard.
* **Large dataset (1,000+ entries):** CSV generation must not freeze UI — consider async generation if > 5,000 entries.
* **Browser blocks download:** Some browsers may block auto-downloads — use standard `<a download>` pattern which is broadly supported.

---

## Dependencies

| Dependency | Module |
| --- | --- |
| Data Persistence Layer | `F-01` — `getExpenses()` |

---

## API Requirements

* No backend API. CSV is generated entirely client-side.

---

## Database Impact

* Read-only — no writes to localStorage.

---

## UI Components

| Component | Description |
| --- | --- |
| `ExportButton` | "Export CSV" button. Disabled state while generating (prevents double-click). |
| `EmptyExportAlert` | Toast or alert shown when export is attempted with zero entries. |

---

## Security Requirements

| Requirement | Detail |
| --- | --- |
| No injection | CSV content is generated from stored data only — no user input at export time. |
| Blob cleanup | Revoke `URL.createObjectURL` blob after download to free memory. |

---

## Acceptance Criteria

* [ ] GIVEN expenses exist, WHEN "Export CSV" is clicked, THEN a `.csv` file downloads with filename `expensesnap_export_YYYY-MM-DD.csv`.
* [ ] GIVEN the downloaded CSV, WHEN opened, THEN the header row is `date,category,amount` and every stored entry has a corresponding data row.
* [ ] GIVEN amount `150.00` and date `2026-06-14` stored, WHEN exported, THEN the CSV row contains `2026-06-14,CategoryName,150.00` exactly.
* [ ] GIVEN zero expenses, WHEN "Export CSV" is clicked, THEN alert "No expenses to export." is shown and no file is downloaded.
* [ ] GIVEN the button is clicked, WHEN download initiates, THEN it begins within ≤ 500ms.

---

## Definition of Done

- [ ] `ExportButton` component rendered on dashboard.
- [ ] `exportCSV()` function generates valid CSV string with correct header and data rows.
- [ ] RFC 4180 CSV escaping implemented for commas and quotes in category values.
- [ ] Empty-state guard prevents download and shows alert.
- [ ] Blob URL revoked after download.
- [ ] Download initiates within 500ms.
- [ ] All acceptance criteria pass.
