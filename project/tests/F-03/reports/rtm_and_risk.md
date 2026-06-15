# QA Artifacts & Traceability Matrix — Feature F-03

This report provides the Requirement Traceability Matrix (RTM), risk assessment, coverage report, and test plan for Feature F-03 (Expense List & Delete).

---

## 1. Requirement Traceability Matrix (RTM)

| Req ID | Requirement Description | Test Case ID | Test Type | Verification Status |
| --- | --- | --- | --- | --- |
| **FR-14** | Fetch expenses and display sorted chronologically newest first | `TC-FUN-03-02` | Functional | Verified |
| **FR-15** | Renders formatted date, category, and amount (2 decimal places) | `TC-SMK-03-01` | Smoke | Verified |
| **FR-16** | Renders Delete button/icon per entry row | `TC-SMK-03-01` | Smoke | Verified |
| **FR-17** | Clicking delete triggers browser confirm dialog | `TC-FUN-03-04`, `TC-INT-03-01` | Functional / Integration | Verified |
| **FR-18** | Successful deletion triggers UI components refresh | `TC-REG-03-02` | Regression | Verified |
| **FR-19** | Empty list renders "No expenses yet. Add one above!" placeholder | `TC-FUN-03-03` | Functional | Verified |

---

## 2. Acceptance Criteria Verification Matrix

| Acceptance Criteria (AC) | Mapped Test Case(s) | Status |
| --- | --- | --- |
| **AC-01**: Expenses are rendered sorted by date (newest first) | `TC-FUN-03-02` | Pass |
| **AC-02**: Clicking delete prompts confirm dialog; removes expense on accept | `TC-FUN-03-04`, `TC-INT-03-01` | Pass |
| **AC-03**: Deleted expense does not reappear after refresh | Verified in F-01 `TC-REG-01` | Pass |
| **AC-04**: Empty array renders "No expenses yet. Add one above!" | `TC-FUN-03-03` | Pass |
| **AC-05**: Added entry appears at top of the list | `TC-FUN-03-02` | Pass |

---

## 3. Risk Assessment

| Risk Description | Severity | Likelihood | Mitigation Strategy |
| --- | --- | --- | --- |
| **Silent deletions:** Users accidentally click delete and remove entries. | Medium | High | Implemented browser-native `window.confirm` dialog block before F-01 callback (`TC-INT-03-01`). |
| **XSS injection in rows:** Malicious HTML in categories executes in tabular rows. | High | Low | React output string interpolations execute text encoding natively (`TC-SEC-03-01`). |
| **List rendering flicker:** React list refreshes cause performance lag. | Low | Medium | Configured unique ID mappings for keys (`key={expense.id}`) to minimize DOM re-paint. |

---

## 4. Test Data Requirements

- **Chronological list datasets:** Multiple expenses with unsorted dates to test sorting algorithms.
- **Empty listing state:** Blank lists containing 0 items.
- **Security test payloads:** Special markup strings in category elements.

---

## 5. Coverage Report & Findings

### Coverage Metrics
- **UI List Elements:** 100% covered.
- **Delete workflow:** Validation prompts and confirmations verified.
- **Sorting verification:** Chronological newest-first ordering rules verified.
- **DOM encoding check:** Stored XSS prevention verified.
