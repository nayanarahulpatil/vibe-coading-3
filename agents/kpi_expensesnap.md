# KPI Document

**Project:** ExpenseSnap
**Date:** 2026-06-14
**Version:** 1.0
**Reference:** prd_expensesnap.md

---

# KPI Matrix

## Module 1: Expense Entry (Add Expense Form)

| KPI Number | KPI Name | Description | Criteria |
| --- | --- | --- | --- |
| KPI-01 | Form Submission Success Rate | % of valid form submissions that result in a persisted expense entry | ≥ 99% of valid submissions save successfully to localStorage |
| KPI-02 | Amount Field Validation — Empty | System rejects submission when amount field is blank | 100% of empty-amount submissions show "Amount is required." and do not save |
| KPI-03 | Amount Field Validation — Invalid Type | System rejects non-numeric or negative amount values | 100% of `abc` / `-50` inputs show "Enter a valid positive amount." and do not save |
| KPI-04 | Category Field Validation | System rejects submission when no category is selected | 100% of no-category submissions show "Please select a category." and do not save |
| KPI-05 | Date Field Default Behaviour | System auto-fills today's date when date is left blank | Date defaults to current date in 100% of blank-date submissions |
| KPI-06 | Entry Persistence | Added expense is retrievable after page reload | 100% of saved entries persist across browser refresh via localStorage |
| KPI-07 | Unique ID Assignment | Every expense entry is assigned a unique UUID on creation | 0 duplicate IDs across any set of entries; verified via `getExpenses()` |

---

## Module 2: Monthly Summary View

| KPI Number | KPI Name | Description | Criteria |
| --- | --- | --- | --- |
| KPI-08 | Summary Accuracy | Monthly totals per category match sum of individual entries for that month | 100% match between displayed totals and arithmetic sum of stored entries |
| KPI-09 | Summary Update Latency | Monthly summary refreshes after add or delete action | Summary reflects change within 300ms of any add/delete operation |
| KPI-10 | Multi-Month Segregation | Expenses from different months are grouped and displayed separately | Entries from Month A do not appear in Month B totals; 0 cross-month bleed |
| KPI-11 | Empty State Handling | Summary view renders gracefully when no expenses exist | Displays empty state message; no JS errors or broken layout |

---

## Module 3: Bar Chart Visualisation

| KPI Number | KPI Name | Description | Criteria |
| --- | --- | --- | --- |
| KPI-12 | Chart Render Latency | Bar chart updates within threshold after expense is added | Chart re-renders within ≤ 300ms of adding or deleting an expense |
| KPI-13 | Category Bar Accuracy | Each bar height/value corresponds to the correct category total | 100% of category totals match between chart bars and monthly summary table |
| KPI-14 | Single-Category Render | Chart renders correctly when only one expense category is present | Single bar displays without layout errors, axis distortion, or JS exceptions |
| KPI-15 | Multi-Category Render (≥5 Expenses) | Chart correctly displays ≥ 2 category bars when 5 expenses are added | All categories represented; bar heights proportional to respective totals |
| KPI-16 | Chart-to-Summary Consistency | Chart and summary table always show identical data | 0 discrepancies between chart values and summary table values at any state |

---

## Module 4: CSV Export

| KPI Number | KPI Name | Description | Criteria |
| --- | --- | --- | --- |
| KPI-17 | Export Completeness | Downloaded CSV contains 100% of stored expense entries | Row count in CSV = total entries in localStorage; 0 missing entries |
| KPI-18 | Export Column Accuracy | CSV columns match required schema: date, category, amount | CSV header row = `date,category,amount`; all values correctly mapped |
| KPI-19 | Data Value Integrity | Amount and date values in CSV match stored values exactly | 0 rounding errors, format changes, or data corruption in exported values |
| KPI-20 | Empty Export Guard | System blocks export and alerts user when no expenses exist | Clicking export with 0 entries shows alert "No expenses to export." — no file downloaded |
| KPI-21 | Export Trigger Latency | CSV file download initiates promptly after button click | Download begins within ≤ 500ms of clicking "Export CSV" |

---

## Module 5: Data Management (CRUD & localStorage)

| KPI Number | KPIName | Description | Criteria |
| --- | --- | --- | --- |
| KPI-22 | Delete Accuracy | Deleted expense is removed from list, summary, and chart immediately | 100% of delete actions remove entry from all three views within 300ms |
| KPI-23 | Delete Persistence | Deleted entry does not reappear after page reload | 0 ghost entries after reload following delete |
| KPI-24 | localStorage Quota Handling | System handles storage unavailable or quota-exceeded gracefully | Shows "Storage unavailable. Please clear some data." — no silent data loss |
| KPI-25 | Data Schema Integrity | All stored entries conform to `{ id, amount, category, date }` schema | 0 entries with missing or null required fields stored in localStorage |

---

## Module 6: Operational & Performance

| KPI Number | KPI Name | Description | Criteria |
| --- | --- | --- | --- |
| KPI-26 | Page Load Time | Application fully loads and is interactive | Initial load ≤ 2 seconds on standard broadband connection |
| KPI-27 | JavaScript Error Rate | No uncaught JS errors during normal user flows | 0 console errors during add, delete, chart render, and export operations |
| KPI-28 | Cross-Browser Compatibility | App functions correctly across major browsers | Passes all acceptance criteria on Chrome, Firefox, Edge (latest stable versions) |
| KPI-29 | Large Dataset Performance | App remains stable with high entry volume | No memory crash or UI freeze with up to 1,000 expense entries |

---

## Module 7: Security & Compliance

| KPI Number | KPI Name | Description | Criteria |
| --- | --- | --- | --- |
| KPI-30 | Client-Side Data Isolation | Data stored in localStorage is scoped to origin only | No cross-origin data leakage; storage key namespaced to app domain |
| KPI-31 | No Sensitive Data in Console | No expense data is logged to browser console in production build | 0 `console.log` statements exposing financial data in production |
| KPI-32 | Input Sanitisation | User inputs are sanitised before storage and render | No XSS vectors via amount, category, or date fields; special characters escaped |

---

# Development Timeline

| Sprint | Focus Area | Deliverables |
| --- | --- | --- |
| Sprint 1 | Foundation & Expense Entry | Project scaffold, Add Expense form with full validation (KPI-01 to KPI-07), localStorage persistence |
| Sprint 2 | Monthly Summary & CRUD | Monthly summary view with grouping and totals (KPI-08 to KPI-11), Delete functionality (KPI-22 to KPI-25) |
| Sprint 3 | Bar Chart Visualisation | Category bar chart with real-time updates (KPI-12 to KPI-16) |
| Sprint 4 | CSV Export | Export function, column mapping, empty guard, download trigger (KPI-17 to KPI-21) |
| Sprint 5 | QA, Performance & Security | Cross-browser testing, performance validation, input sanitisation, error rate audit (KPI-26 to KPI-32) |

---

# Success Criteria

| Category | Success Metric | Target |
| --- | --- | --- |
| Functional — Expense Entry | Valid expense saved and displayed after form submission | 100% of valid submissions persist |
| Functional — Validation | All invalid inputs (empty, non-numeric, negative, no category) blocked | 100% validation coverage, 0 invalid entries saved |
| Functional — Summary | Monthly totals match sum of individual entries per category | 0 calculation discrepancies |
| Functional — Chart | Bar chart renders correctly for 1 to N categories, updates ≤ 300ms | 100% accuracy vs. summary table |
| Functional — CSV Export | CSV contains all entries with correct columns and values | 0 missing rows, 0 data integrity errors |
| Functional — Delete | Entry removed from list, summary, and chart within 300ms | 100% of deletes reflected instantly across all views |
| Performance | Page load time, chart render, export trigger | Load ≤ 2s; chart ≤ 300ms; export ≤ 500ms |
| Stability | No JS errors during any standard user flow | 0 uncaught exceptions across all modules |
| Security | No XSS, no console data leaks, localStorage scoped to origin | 0 security violations |
| Compatibility | All features work on Chrome, Firefox, Edge latest stable | 100% pass rate across browsers |
