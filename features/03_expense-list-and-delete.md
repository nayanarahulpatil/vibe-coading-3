# Feature: Expense List & Delete

**Feature ID:** F-03
**Priority:** 3 (Read + Delete completes CRUD)
**KPI Refs:** KPI-06, KPI-22, KPI-23, KPI-25

---

## Purpose

Display all stored expenses in a scrollable list view. Each entry shows date, category, and amount. Provide a delete action per entry that removes it from storage and updates all dependent views in real time.

---

## User Stories

* **US-07:** As a freelancer, I want to see all my logged expenses in a list so I can review what I've tracked.
* **US-08:** As a user, I want to delete an incorrect expense so my records stay accurate.
* **US-09:** As a user, I want deletions to reflect immediately across the summary and chart so I always see current data.

---

## Functional Requirements

| ID | Requirement |
| --- | --- |
| FR-14 | On page load, call `getExpenses()` and render all entries in a list/table sorted by date (newest first). |
| FR-15 | Each row displays: Date (formatted), Category, Amount (formatted with 2 decimal places). |
| FR-16 | Each row has a Delete button/icon. |
| FR-17 | On delete click, show confirmation (optional in v1.0 — defer to user preference). Call `deleteExpense(id)`. |
| FR-18 | After delete, re-render list, monthly summary, and bar chart within 300ms. |
| FR-19 | If no expenses exist, show an empty state message: "No expenses yet. Add one above!" |

---

## Validation Rules

| Rule | Detail |
| --- | --- |
| Delete target | Only delete the exact entry matching the provided UUID. Verify entry exists before calling delete. |

---

## Edge Cases

* **Delete the last entry:** List transitions to empty state. Summary and chart render empty/zero state gracefully.
* **Delete from a multi-entry list:** Remaining entries re-render without position jump or flicker.
* **Rapid sequential deletes:** Each delete must complete before the next is processed — serialise delete operations.
* **Page reload after delete:** Deleted entry must not reappear (KPI-23).

---

## Dependencies

| Dependency | Module |
| --- | --- |
| Data Persistence Layer | `F-01` — `getExpenses()`, `deleteExpense()` |

---

## API Requirements

* No backend API. Reads from and writes to localStorage via F-01 functions.

---

## Database Impact

* `deleteExpense(id)` reduces the stored array by one entry.

---

## UI Components

| Component | Description |
| --- | --- |
| `ExpenseList` | Container that maps over expenses array and renders rows. |
| `ExpenseRow` | Single row displaying date, category, amount, and delete action. |
| `EmptyState` | Message displayed when expense array is empty. |

---

## Security Requirements

| Requirement | Detail |
| --- | --- |
| Output encoding | When rendering category text in the DOM, use text content (not `innerHTML`) to prevent XSS. |
| ID validation | Validate that `id` passed to `deleteExpense` is a valid UUID string before processing. |

---

## Acceptance Criteria

* [ ] GIVEN expenses exist in localStorage, WHEN the page loads, THEN all entries are displayed in the list sorted by date (newest first).
* [ ] GIVEN an expense row, WHEN the delete action is triggered, THEN the entry is removed from the list, summary, and chart within 300ms.
* [ ] GIVEN a deleted entry, WHEN the page is reloaded, THEN the entry does not reappear.
* [ ] GIVEN zero expenses, WHEN the list renders, THEN "No expenses yet. Add one above!" is displayed.
* [ ] GIVEN a new expense is added via F-02, WHEN the list re-renders, THEN the new entry appears at the top.

---

## Definition of Done

- [ ] `ExpenseList` renders all stored entries on load.
- [ ] `ExpenseRow` displays date, category, amount, and delete button.
- [ ] Delete removes entry from localStorage and triggers re-render of list, summary, chart.
- [ ] Empty state renders when no entries exist.
- [ ] No XSS via category rendering.
- [ ] All acceptance criteria pass.
