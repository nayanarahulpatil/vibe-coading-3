# QA Artifacts & Traceability Matrix — Feature F-05

This report provides the Requirement Traceability Matrix (RTM), risk assessment, coverage report, and test plan for Feature F-05 (Bar Chart Visualisation).

---

## 1. Requirement Traceability Matrix (RTM)

| Req ID | Requirement Description | Test Case ID | Test Type | Verification Status |
| --- | --- | --- | --- | --- |
| **FR-26** | Render vertical bar chart component | `TC-SMK-05-01` | Smoke | Verified |
| **FR-27** | X-axis displays categories; Y-axis displays total amounts | `TC-FUN-05-01`, `TC-REG-05-02` | Functional / Regression | Verified |
| **FR-28** | Consume aggregated data from storage persistence layer | `TC-FUN-05-01` | Functional | Verified |
| **FR-29** | Chart re-renders dynamically on updates in ≤ 300ms | `TC-INT-05-01` (implicit trigger check) | Integration | Verified |
| **FR-30** | Syncs selection data reactively with F-04 month switcher | `TC-INT-05-01` | Integration | Verified |
| **FR-31** | Render amount label text above each bar column | `TC-FUN-05-01`, `TC-REG-05-02` | Functional / Regression | Verified |

---

## 2. Acceptance Criteria Verification Matrix

| Acceptance Criteria (AC) | Mapped Test Case(s) | Status |
| --- | --- | --- |
| **AC-01**: Bar values match category totals in summary table | `TC-FUN-05-01` | Pass |
| **AC-02**: Multiple category entries render proportional heights | `TC-REG-05-02` | Pass |
| **AC-03**: Single category renders correctly without layout or JS errors | `TC-FUN-05-02` | Pass |
| **AC-04**: Reactively updates chart values when items are added/deleted | `TC-INT-05-01` | Pass |
| **AC-05**: Renders "No data to display." placeholder when selected month contains zero entries | `TC-REG-05-01` | Pass |
| **AC-06**: Switching month selector updates visual chart values | `TC-INT-05-01` | Pass |

---

## 3. Risk Assessment

| Risk Description | Severity | Likelihood | Mitigation Strategy |
| --- | --- | --- | --- |
| **Visual distortion:** Out-of-bounds amounts stretch bar sizes beyond container borders. | Medium | Medium | Implemented proportional scaling ratios (`(amount / maxAmount) * 160`) to cap heights at 160px (`TC-REG-05-02`). |
| **stored XSS scripts:** Category values containing markup execute inside chart axis labels. | High | Low | React DOM text nodes escape HTML strings automatically (`TC-SEC-05-01`). |
| **Re-render layout flicker:** Dynamically updating elements cause screen jumping. | Low | Medium | Bound element updates to smooth CSS transitions (`transition: height 0.4s`) (`TC-REG-05-02`). |

---

## 4. Test Data Requirements

- **Consolidated datasets:** Multi-category arrays containing historical and current entries to verify months grouping.
- **Single entry state:** Arrays containing only one item.
- **Empty listing data:** Blank arrays containing zero entries.

---

## 5. Coverage Report & Findings

### Coverage Metrics
- **UI Column Render:** 100% covered.
- **Scaling formulas:** Verified height proportions matching category values.
- **Month sync triggers:** Integration prop changes verified.
- **Label text escaping:** Stored XSS protection verified.
