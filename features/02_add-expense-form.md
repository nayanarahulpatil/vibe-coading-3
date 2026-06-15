# Feature: Add Expense Form

**Feature ID:** F-02
**Priority:** 2 (Core input — enables all downstream features)
**KPI Refs:** KPI-01, KPI-02, KPI-03, KPI-04, KPI-05, KPI-07

---

## Purpose

Provide a form that allows the user to create a new expense entry by inputting amount, selecting a category, and picking a date. Validates all inputs client-side before persisting via the data persistence layer.

---

## User Stories

* **US-04:** As a freelancer, I want to quickly log an expense with its amount, category, and date so I can track my spending.
* **US-05:** As a user, I want the form to show clear errors if I enter invalid data so I can correct my input before saving.
* **US-06:** As a user, I want the date to default to today so I can log today's expenses faster.

---

## Functional Requirements

| ID | Requirement |
| --- | --- |
| FR-08 | Render a form with three fields: Amount (number input), Category (dropdown select), Date (date picker). |
| FR-09 | Category dropdown options: `Food`, `Travel`, `Utilities`, `Entertainment`, `Health`, `Other`. |
| FR-10 | Date field defaults to the current date (`YYYY-MM-DD`). |
| FR-11 | On valid submission, call `addExpense({ amount, category, date })` from the persistence layer. |
| FR-12 | After successful save, clear the form fields (reset amount, keep category/date defaults). |
| FR-13 | After successful save, trigger re-render of expense list, monthly summary, and bar chart. |

---

## Validation Rules

| Field | Rule | Error Message |
| --- | --- | --- |
| Amount | Required, must be a positive number (`> 0`), numeric only | Empty: "Amount is required." · Invalid: "Enter a valid positive amount." |
| Category | Required, must be one of the predefined options | "Please select a category." |
| Date | Optional — defaults to today if blank. Must be valid `YYYY-MM-DD` if provided. | "Enter a valid date." |

---

## Edge Cases

* **Rapid double-submit:** Disable the "Add" button during save operation to prevent duplicate entries.
* **Very large amount (e.g., 999999999):** Accept — no upper cap defined in PRD. Display as-is.
* **Decimal precision:** Accept up to 2 decimal places. Round/truncate beyond 2 decimals on save.
* **Future dates:** Allowed — freelancers may pre-log planned expenses.
* **localStorage failure on save:** Surface persistence layer error ("Storage unavailable…") — form data remains so user can retry.

---

## Dependencies

| Dependency | Module |
| --- | --- |
| Data Persistence Layer | `F-01` — `addExpense()` function |

---

## API Requirements

* No backend API. Calls `addExpense()` from F-01.

---

## Database Impact

* Adds one new entry to the `expensesnap_expenses` array in localStorage per submission.

---

## UI Components

| Component | Description |
| --- | --- |
| `ExpenseForm` | Container form with amount input, category select, date picker, and "Add" button. |
| `FormField` | Reusable field wrapper with label and inline error message slot. |
| `CategorySelect` | Dropdown with predefined category options + placeholder "Select category". |
| `SubmitButton` | "Add" button with disabled state during save. |

---

## Security Requirements

| Requirement | Detail |
| --- | --- |
| Input sanitisation | Sanitise category and any string inputs before passing to persistence layer to prevent stored XSS. |
| No eval | Do not use `eval()` or `innerHTML` with user input for amount parsing. Use `parseFloat()`. |

---

## Acceptance Criteria

* [ ] GIVEN the form is open, WHEN user enters valid amount + category + date and clicks "Add", THEN the expense is saved and appears in the expense list.
* [ ] GIVEN the amount field is empty, WHEN "Add" is clicked, THEN "Amount is required." is shown inline and no entry is saved.
* [ ] GIVEN amount is `abc` or `-50`, WHEN "Add" is clicked, THEN "Enter a valid positive amount." is shown and no entry is saved.
* [ ] GIVEN no category is selected, WHEN "Add" is clicked, THEN "Please select a category." is shown and no entry is saved.
* [ ] GIVEN the date field is left blank, WHEN "Add" is clicked with valid amount + category, THEN the entry is saved with today's date.
* [ ] GIVEN a successful save, WHEN the form resets, THEN the amount field is cleared and date defaults to today.

---

## Definition of Done

- [ ] `ExpenseForm` component renders with all three fields and "Add" button.
- [ ] All validation rules implemented with inline error messages.
- [ ] Date defaults to today on mount and after reset.
- [ ] Successful submission calls `addExpense()` and triggers list/summary/chart re-render.
- [ ] Double-submit prevention implemented.
- [ ] Input sanitisation applied to all string fields.
- [ ] All acceptance criteria pass.
