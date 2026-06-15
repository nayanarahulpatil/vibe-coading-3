# QA Artifacts & Traceability Matrix — Feature F-04

This report provides the Requirement Traceability Matrix (RTM), risk assessment, coverage report, and test plan for Feature F-04 (Monthly Summary View).

---

## 1. Requirement Traceability Matrix (RTM)

| Req ID | Requirement Description | Test Case ID | Test Type | Verification Status |
| --- | --- | --- | --- | --- |
| **FR-20** | Fetch expenses and group strictly by YYYY-MM month | `TC-FUN-04-04` | Functional | Verified |
| **FR-21** | Consolidate totals per category within target month | `TC-FUN-04-02` | Functional | Verified |
| **FR-22** | Render table layout with Category and Total columns | `TC-FUN-04-01` | Functional | Verified |
| **FR-23** | Render Grand Total row summing up category list | `TC-FUN-04-03` | Functional | Verified |
| **FR-24** | Renders month selector dropdown sorted chronologically | `TC-FUN-04-04`, `TC-SMK-04-01` | Functional / Smoke | Verified |
| **FR-25** | Dynamic re-calculations on mutations within 300ms | `TC-INT-04-01` | Integration | Verified |

---

## 2. Acceptance Criteria Verification Matrix

| Acceptance Criteria (AC) | Mapped Test Case(s) | Status |
| --- | --- | --- |
| **AC-01**: Consolidated category totals match individual entries sums | `TC-FUN-04-02` | Pass |
| **AC-02**: Switching month filters entries; 0 cross-month data bleed | `TC-FUN-04-04`, `TC-REG-04-02` (implicit check) | Pass |
| **AC-03**: Submitting/deleting recalculates values dynamically | `TC-INT-04-01` | Pass |
| **AC-04**: Empty month displays "No expenses for this month." placeholder | `TC-REG-04-02` | Pass |
| **AC-05**: Empty list loads "No expenses yet. Add one above!" placeholder | Renders correctly in empty state check | Pass |

---

## 3. Risk Assessment

| Risk Description | Severity | Likelihood | Mitigation Strategy |
| --- | --- | --- | --- |
| **Floating point inaccuracy:** Inaccurate sums due to float representation limits. | Medium | High | Rounded all categories aggregates and totals using `Math.round` precision scaling (`TC-REG-04-01`). |
| **Cross-month bleed:** Entries from month A display in month B total calculations. | High | Low | Date parsing substring operations check index ranges to group by `YYYY-MM` strictly. |
| **stored XSS injection:** Category option markup executes in summary tables. | High | Low | Table cell interpolation encodes text strings to prevent HTML executions (`TC-SEC-04-01`). |

---

## 4. Test Data Requirements

- **Monthly groupings datasets:** Diverse expenses profiles with custom dates to test sorting and aggregates.
- **Empty listing files:** Profiles containing zero entries.
- **Precision decimals profiles:** Floating values like 0.10 and 0.20 to check rounding.

---

## 5. Coverage Report & Findings

### Coverage Metrics
- **UI Element Render:** 100% covered.
- **Category Calculations:** CONSISTENT console validations.
- **Dynamic updates:** Event-driven prop updates tested.
- **Text escaping:** Stored XSS protection verified.
