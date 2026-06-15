# Feature: Bar Chart Visualisation

**Feature ID:** F-05
**Priority:** 5 (Visual layer — depends on summary data)
**KPI Refs:** KPI-12, KPI-13, KPI-14, KPI-15, KPI-16

---

## Purpose

Render a bar chart that visualises expense totals per category for the selected month. Updates in real time when expenses are added or deleted, giving the user an instant visual understanding of their spending distribution.

---

## User Stories

* **US-12:** As a freelancer, I want to see a bar chart of my monthly expenses by category so I can quickly spot where I'm spending the most.
* **US-13:** As a user, I want the chart to update immediately when I add or delete an expense so the visual is always in sync with my data.

---

## Functional Requirements

| ID | Requirement |
| --- | --- |
| FR-26 | Render a bar chart using a lightweight charting library (e.g., Recharts or Chart.js via react-chartjs-2). |
| FR-27 | X-axis: category names. Y-axis: total amount. One bar per category. |
| FR-28 | Data source: same aggregated data used by the Monthly Summary (F-04) for the selected month. |
| FR-29 | Chart re-renders within ≤ 300ms of any add or delete event. |
| FR-30 | Chart syncs with the month selector in F-04 — when user switches month, chart updates to that month's data. |
| FR-31 | Display amount value on or above each bar for readability. |

---

## Validation Rules

| Rule | Detail |
| --- | --- |
| Data consistency | Bar values must exactly match the corresponding category totals in the summary table (KPI-16). |
| Non-negative | All bar values are ≥ 0 (amounts are always positive by F-02 validation). |

---

## Edge Cases

* **Single category:** Chart renders one bar without axis distortion, label overlap, or JS errors (KPI-14).
* **Many categories (≥ 6):** Chart remains readable — bars resize or scroll horizontally if needed.
* **No expenses for selected month:** Chart area shows empty state message: "No data to display."
* **Very large amount on one bar:** Y-axis scales dynamically; no bar overflow or clipping.
* **All categories have equal amounts:** Bars render at identical heights — no rounding artefacts.

---

## Dependencies

| Dependency | Module |
| --- | --- |
| Data Persistence Layer | `F-01` — `getExpenses()` |
| Monthly Summary View | `F-04` — shares aggregated data + month selector state |
| Charting Library | `recharts` or `react-chartjs-2` (to be installed as dependency) |

---

## API Requirements

* No backend API. Chart consumes client-side aggregated data.

---

## Database Impact

* Read-only — no writes to localStorage.

---

## UI Components

| Component | Description |
| --- | --- |
| `ExpenseBarChart` | Wrapper component that receives aggregated category totals and renders the bar chart. |
| `ChartEmptyState` | Overlay/message shown when no data exists for the selected month. |

---

## Security Requirements

| Requirement | Detail |
| --- | --- |
| No injection via labels | Category names rendered as chart labels must be text-only — no HTML interpretation. |

---

## Acceptance Criteria

* [ ] GIVEN ≥ 2 categories of expenses in the current month, WHEN the chart renders, THEN each bar height/value matches the category total in the summary table.
* [ ] GIVEN 5 expenses across ≥ 2 categories have been added, WHEN the chart is viewed, THEN all categories are represented with proportional bar heights (KPI-15).
* [ ] GIVEN only 1 category exists, WHEN the chart renders, THEN a single bar displays without layout errors or JS exceptions (KPI-14).
* [ ] GIVEN an expense is added or deleted, WHEN the chart re-renders, THEN the update completes within ≤ 300ms (KPI-12).
* [ ] GIVEN no expenses exist for the selected month, WHEN the chart area loads, THEN "No data to display." is shown.
* [ ] GIVEN the user switches months in the summary, WHEN the chart updates, THEN it shows data for the newly selected month only.

---

## Definition of Done

- [ ] `ExpenseBarChart` component implemented with a charting library.
- [ ] X-axis = categories, Y-axis = amounts, value labels on bars.
- [ ] Chart syncs with month selector and re-renders within 300ms of data changes.
- [ ] Single-category, multi-category, and empty state edge cases handled.
- [ ] Bar values match summary table values with 0 discrepancies.
- [ ] All acceptance criteria pass.
