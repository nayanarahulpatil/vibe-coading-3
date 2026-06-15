# QA Artifacts & Traceability Matrix — Feature F-01

This report provides the Requirement Traceability Matrix (RTM), risk assessment, coverage report, and test plan for Feature F-01 (Data Persistence Layer).

---

## 1. Requirement Traceability Matrix (RTM)

| Req ID | Requirement Description | Test Case ID | Test Type | Verification Status |
| --- | --- | --- | --- | --- |
| **FR-01** | Store entries under single key `expensesnap_expenses` | `TC-INT-01`, `TC-INT-02` | Integration | Verified |
| **FR-02** | Conform to schema: `{ id, amount, category, date }` | `TC-FUN-01`, `TC-REG-02` | Functional / Regression | Verified |
| **FR-03** | `getExpenses()` parses all entries | `TC-FUN-06`, `TC-SMK-01` | Functional / Smoke | Verified |
| **FR-04** | `saveExpenses()` writes array to storage | `TC-REG-02`, `TC-REG-03` | Functional / Regression | Verified |
| **FR-05** | `addExpense()` appends item with UUID | `TC-INT-01`, `TC-SMK-01` | Integration / Smoke | Verified |
| **FR-06** | `deleteExpense()` filters out item by ID | `TC-INT-02`, `TC-SMK-01` | Integration / Smoke | Verified |
| **FR-07** | State change CustomEvent dispatched | `TC-INT-01`, `TC-INT-02` | Integration | Verified |

---

## 2. Acceptance Criteria Verification Matrix

| Acceptance Criteria (AC) | Mapped Test Case(s) | Status |
| --- | --- | --- |
| **AC-01**: Valid expense saved and retrievable via `getExpenses()` | `TC-SMK-01` | Pass |
| **AC-02**: `deleteExpense()` removes item; not returned by future calls | `TC-SMK-01`, `TC-INT-02` | Pass |
| **AC-03**: Saved entries persist across page reloads | `TC-SMK-01` (mock refresh) | Pass |
| **AC-04**: Storage full/unavailable displays error message | `TC-REG-03` | Pass |
| **AC-05**: 0 duplicate IDs assigned across entries | `TC-REG-04` (in storage.test.ts) | Pass |

---

## 3. Risk Assessment

| Risk Description | Severity | Likelihood | Mitigation Strategy |
| --- | --- | --- | --- |
| **localStorage Quota Full:** Write fails, causing user to silently lose data. | High | Medium | Implemented try-catch block in `saveExpenses` returning explicit error to propagate to UI. |
| **Data Corruption:** Non-JSON values or manual edits in browser storage corrupt data. | Medium | Low | Implemented JSON parse recovery in `getExpenses()`, falling back to `[]` and updating key. |
| **Concurrent Browsing Tabs:** Out-of-sync storage overrides between tabs. | Low | Low | Documented as known limitation for v1.0. Future sync via window `storage` event. |

---

## 4. Test Data Requirements

- **Clean state data:** Initial state with no storage keys configured.
- **Corrupt state data:** Simulated non-array values or invalid JSON string types.
- **Invalid boundaries:** Negative amounts, missing categories, dates containing invalid numbers/formatting.
- **High volume profiles:** 1,000 entries dataset used for latency benchmarks.

---

## 5. Coverage Report & Findings

### Coverage Metrics
- **Validation Logic Coverage:** 100% (covering amount, category, date, and ID validation).
- **Core Operations Coverage:** 100% (covering add, get, delete, save).
- **Security Check coverage:** Stored XSS boundary evaluated.
- **Performance coverage:** Verified latency checks.

### Identified Gaps & Missing Implementations
- **API Tests:** As the persistence layer is entirely client-side, there are no backend APIs to test. API tests are marked **Not Applicable** (N/A) for F-01.
- **UI Tests:** Visual component validation is out of scope for F-01 (logical layer only) and will be covered under F-02 (Add Expense form).
- **Untestable Requirements:** Quota availability varies per browser environment. Real quota testing is simulated using Jest method spys.
