# QA Artifacts & Traceability Matrix — Feature F-02

This report provides the Requirement Traceability Matrix (RTM), risk assessment, coverage report, and test plan for Feature F-02 (Add Expense Form).

---

## 1. Requirement Traceability Matrix (RTM)

| Req ID | Requirement Description | Test Case ID | Test Type | Verification Status |
| --- | --- | --- | --- | --- |
| **FR-08** | Render Amount, Category, and Date fields | `TC-FUN-02-01` | Functional | Verified |
| **FR-09** | Category dropdown lists predefined options | `TC-FUN-02-01` | Functional | Verified |
| **FR-10** | Date field defaults to YYYY-MM-DD format today | `TC-FUN-02-05`, `TC-SMK-02-01` | Functional / Smoke | Verified |
| **FR-11** | Submit action triggers F-01 `addExpense()` call | `TC-INT-02-01` | Integration | Verified |
| **FR-12** | Successful save resets amount field and maintains defaults | `TC-FUN-02-05`, `TC-SMK-02-01` | Functional / Smoke | Verified |
| **FR-13** | Save triggers downstream components refresh | `TC-SMK-02-01` | Smoke | Verified |

---

## 2. Acceptance Criteria Verification Matrix

| Acceptance Criteria (AC) | Mapped Test Case(s) | Status |
| --- | --- | --- |
| **AC-01**: Valid submission appends expense to list and refreshes UI | `TC-SMK-02-01`, `TC-INT-02-01` | Pass |
| **AC-02**: Empty amount displays "Amount is required." inline error | `TC-FUN-02-02` | Pass |
| **AC-03**: Invalid amount (abc/-50) displays warning | `TC-FUN-02-03` | Pass |
| **AC-04**: Empty category displays "Please select a category." error | `TC-FUN-02-04` | Pass |
| **AC-05**: Blank date defaults to current date | `TC-SMK-02-01` (mock date string validation) | Pass |
| **AC-06**: Successful save resets amount field | `TC-FUN-02-05`, `TC-SMK-02-01` | Pass |

---

## 3. Risk Assessment

| Risk Description | Severity | Likelihood | Mitigation Strategy |
| --- | --- | --- | --- |
| **Double-Click submissions:** Rapid user double clicks create duplicate entries in localStorage. | Medium | High | Submission button disabled during request handling state (`TC-REG-02-02`). |
| **Stored XSS Attack:** JavaScript injected in category option executes in context. | High | Low | Inputs are HTML-escaped/sanitized before passing to persistence helper (`TC-SEC-02-01`). |
| **Decimal Precision Loss:** Floating point arithmetic values overflow. | Low | Medium | Math.round rounding applied to amount values to restrict data to 2 decimal places. |

---

## 4. Test Data Requirements

- **Happy path dataset:** Valid numeric amounts, standard category selection, and current dates.
- **Validations boundaries:** Non-numeric keys, negative floats, empty strings.
- **Security payloads:** Special regex characters, script tags, HTML elements.

---

## 5. Coverage Report & Findings

### Coverage Metrics
- **UI Form Elements:** 100% covered.
- **Validation coverage:** Amount, Category, and Date validator rules verified.
- **Double click and precision guards:** Regression test validation.
- **Sanitisation validation:** Stored XSS prevention verified.
