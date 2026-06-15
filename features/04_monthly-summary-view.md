# Feature: Monthly Summary View

**Feature ID:** F-04
**Priority:** 4 (Aggregation view — depends on CRUD being functional)
**KPI Refs:** KPI-08, KPI-09, KPI-10, KPI-11

---

## Purpose

Aggregate and display expense totals grouped by month and category in a structured table. Provides the user with a clear view of their spending patterns over time.

---

## User Stories

* **US-10:** As a freelancer, I want to see my total spending per category for each month so I can identify where my money goes.
* **US-11:** As a user, I want the summary to update in real time when I add or delete an expense so the data is always current.

---

## Functional Requirements

| ID | Requirement |
| --- | --- |
| FR-20 | Read all expenses via `getExpenses()` and group by month (`YYYY-MM`). |
| FR-21 | Within each month, calculate total amount per category. |
| FR-22 | Display a summary table with columns: Category, Total Amount. |
| FR-23 | Display a grand total row summing all categories for the selected/current month. |
| FR-24 | Allow user to switch between months (dropdown or navigation). Default to the current month. |
| FR-25 | Re-calculate and re-render within 300ms of any add or delete event. |

---

## Validation Rules

| Rule | Detail |
| --- | --- |
| Numeric accuracy | Totals must be computed using precise arithmetic (avoid floating-point rounding errors — use `toFixed(2)` for display). |
| Month segregation | Entries from Month A must never appear in Month B totals. Group strictly by `YYYY-MM` substring of `date` field. |

---

## Edge Cases

* **No expenses in selected month:** Show empty state: "No expenses for this month."
* **No expenses at all:** Show empty state: "No expenses yet. Add one above!"
* **Single category in a month:** Summary table renders one row + grand total correctly.
* **Expenses spanning multiple years:** Month selector lists all months with data, ordered newest first.

---

## Dependencies

| Dependency | Module |
| --- | --- |
| Data Persistence Layer | `F-01` — `getExpenses()` |
| Add Expense Form | `F-02` — triggers summary refresh on add |
| Expense List & Delete | `F-03` — triggers summary refresh on delete |

---

## API Requirements

* No backend API. Aggregation is computed client-side from the localStorage array.

---

## Database Impact

* Read-only — no writes to localStorage from this feature.

---

## UI Components

| Component | Description |
| --- | --- |
| `MonthlySummary` | Container that computes and displays the summary table for the selected month. |
| `MonthSelector` | Dropdown or navigation control to switch between months with data. |
| `SummaryTable` | Table with Category and Total Amount columns, plus grand total footer row. |
| `SummaryEmptyState` | Message displayed when no data exists for the selected month. |

---

## Security Requirements

| Requirement | Detail |
| --- | --- |
| Output encoding | Render category names as text content, not `innerHTML`. |

---

## Acceptance Criteria

* [ ] GIVEN expenses exist across ≥ 2 categories in the current month, WHEN the summary is viewed, THEN each category total matches the arithmetic sum of its individual entries.
* [ ] GIVEN expenses exist in different months, WHEN switching months, THEN only that month's entries are aggregated — 0 cross-month bleed.
* [ ] GIVEN an expense is added or deleted, WHEN the summary re-renders, THEN updated totals are visible within 300ms.
* [ ] GIVEN no expenses exist for a month, WHEN that month is selected, THEN "No expenses for this month." is displayed.
* [ ] GIVEN no expenses exist at all, WHEN the summary view loads, THEN "No expenses yet. Add one above!" is displayed.

---

## Definition of Done

- [ ] `MonthlySummary` component implemented with month grouping and category aggregation.
- [ ] `MonthSelector` allows navigation between months with data.
- [ ] Grand total row computes correctly.
- [ ] Summary re-renders within 300ms of data changes.
- [ ] Empty states render for no-data scenarios.
- [ ] All acceptance criteria pass.
