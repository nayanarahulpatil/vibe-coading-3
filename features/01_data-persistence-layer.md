# Feature: Data Persistence Layer

**Feature ID:** F-01
**Priority:** 1 (Foundation — all other features depend on this)
**KPI Refs:** KPI-06, KPI-07, KPI-24, KPI-25, KPI-30

---

## Purpose

Provide a client-side data persistence layer using `localStorage` that all CRUD operations, summary aggregations, chart rendering, and CSV export depend on. This is the single source of truth for the application.

---

## User Stories

* **US-01:** As a freelancer, I want my expenses to persist after closing the browser so I don't lose my data.
* **US-02:** As a user, I want each expense to have a unique identifier so entries can be individually referenced and deleted.
* **US-03:** As a user, I want to be notified if storage is unavailable so I don't silently lose data.

---

## Functional Requirements

| ID | Requirement |
| --- | --- |
| FR-01 | Store all expense entries under a single `localStorage` key (`expensesnap_expenses`). |
| FR-02 | Each entry conforms to schema: `{ id: string (UUID v4), amount: number, category: string, date: string (YYYY-MM-DD) }`. |
| FR-03 | Expose `getExpenses(): Expense[]` — reads and parses all entries from localStorage. |
| FR-04 | Expose `saveExpenses(expenses: Expense[]): void` — serialises and writes array to localStorage. |
| FR-05 | Expose `addExpense(entry: Omit<Expense, 'id'>): Expense` — generates UUID, appends to stored array, returns created entry. |
| FR-06 | Expose `deleteExpense(id: string): void` — filters out entry by ID and persists updated array. |
| FR-07 | On `addExpense` / `deleteExpense`, trigger a state change event that subscribers (summary, chart, list) can react to. |

---

## Validation Rules

| Rule | Detail |
| --- | --- |
| Schema enforcement | Before writing, validate every entry has non-null `id`, positive numeric `amount`, non-empty `category`, valid `date` string. Reject and throw if invalid. |
| Key namespacing | Use `expensesnap_expenses` key to avoid collisions with other apps on the same origin. |

---

## Edge Cases

* **localStorage unavailable (private browsing / quota exceeded):** Wrap all `setItem` calls in try-catch. Surface error message: "Storage unavailable. Please clear some data."
* **Corrupt data in localStorage:** If `JSON.parse` fails on read, reset to empty array `[]` and log warning to console (dev only).
* **Concurrent tabs:** Not supported in v1.0 — document as known limitation.

---

## Dependencies

* None — this is the foundational module.

---

## API Requirements

* No backend API. All operations are synchronous client-side functions over `localStorage`.

---

## Database Impact

* No database. `localStorage` is the sole persistence medium.
* Storage key: `expensesnap_expenses`
* Estimated size per entry: ~120 bytes JSON. Supports ~1,000 entries within typical 5MB localStorage quota.

---

## UI Components

* No direct UI. This module is consumed by all feature UIs.
* Error toast/alert component should render storage-related error messages.

---

## Security Requirements

| Requirement | Detail |
| --- | --- |
| Origin isolation | localStorage is inherently origin-scoped; key namespacing prevents accidental cross-app collisions. |
| No console logging | Production builds must not log expense data to the browser console. |
| Input sanitisation | All string fields (category) must be sanitised before storage to prevent stored XSS. |

---

## Acceptance Criteria

* [ ] GIVEN a valid expense object, WHEN `addExpense()` is called, THEN the entry is persisted in localStorage with a unique UUID and is retrievable via `getExpenses()`.
* [ ] GIVEN an expense exists, WHEN `deleteExpense(id)` is called, THEN the entry is removed from localStorage and not returned by subsequent `getExpenses()` calls.
* [ ] GIVEN the page is reloaded, WHEN `getExpenses()` is called, THEN all previously saved entries are returned intact.
* [ ] GIVEN localStorage is full or unavailable, WHEN a write is attempted, THEN the system shows "Storage unavailable. Please clear some data." and does not silently lose data.
* [ ] GIVEN any set of entries, WHEN inspected, THEN 0 duplicate IDs exist.

---

## Definition of Done

- [ ] `getExpenses`, `addExpense`, `deleteExpense`, `saveExpenses` functions implemented and exported.
- [ ] UUID v4 generation integrated (crypto.randomUUID or equivalent).
- [ ] Schema validation enforced on write.
- [ ] localStorage error handling with user-facing error message.
- [ ] No `console.log` statements exposing expense data in production.
- [ ] All acceptance criteria pass.
