# Developer Handover & Workflow Document

## 1. Project Overview

* **Project Name:** ExpenseSnap
* **Business Purpose:** Provide a clean, zero-config, low-latency freelance expense tracking application. It allows independent contractors to log, track, summarize, visualize, and export tax-deductible expenses without a complex backend database.
* **Problem Statement:** Freelancers often need to log business expenses instantly. Traditional accounting platforms are bulky, require account setups, and involve latency. Simple spreadsheets lack validations, aggregate tables, charts, or automated CSV formatting.
* **Solution Summary:** ExpenseSnap is a serverless React application that uses `localStorage` for client-side persistence. It features an interactive dashboard containing an input form, a chronological transaction list with deletion triggers, month-specific summary tables, dynamic vertical SVG/HTML bar charts, and a compliant RFC 4180 CSV exporter.
* **Key Features:**
  * **Foundation Persistence Layer (F-01):** Single-origin namespaced `localStorage` read/write hooks with schema-enforcement validation and JSON parsing failure recovery.
  * **Add Expense Input Form (F-02):** Input validators (date, amount, category), float-precision rounding, state lock to block double-submits, and HTML text sanitisation.
  * **Recent Entries Grid (F-03):** Chronologically sorted list of logged items with interactive delete verification triggers.
  * **Monthly Summary Grid (F-04):** Tabular summaries grouped by year and month (`YYYY-MM`) with a dynamic month selection switcher and category totals.
  * **Visual Bar Chart (F-05):** Proportional-height vertical chart representation mapped from active month aggregations with zero external library dependencies.
  * **Client-Side CSV Exporter (F-06):** Browser-initiated file generation following RFC 4180 parsing conventions for commas, double quotes, and date suffixes.

---

## 2. Technology Stack

| Layer          | Technologies |
| -------------- | ------------ |
| **Frontend**   | React (18.3.1), TypeScript (5.4.5), Vite (5.2.11), Vanilla CSS (Custom Design System) |
| **Backend**    | None (Client-side execution only) |
| **Database**   | Browser `localStorage` (Origin Isolated) |
| **Testing**    | Jest (29.7.0), React Testing Library (14.3.1), ts-jest (29.1.5), JSDOM |

---

## 3. Architecture Overview

### High-Level Architecture & Request Flow
ExpenseSnap operates entirely on the client's browser. It follows a decoupled state synchronization model leveraging the **Event Notifier Pattern**.

```mermaid
graph TD
    A[ExpenseForm Component] -->|Creates Entry| B(storage.ts: addExpense)
    C[ExpenseList Component] -->|Triggers Delete| D(storage.ts: deleteExpense)
    B -->|Saves to localStorage| E[(localStorage: expensesnap_expenses)]
    D -->|Saves to localStorage| E
    B -->|Dispatches CustomEvent| F{expensesnap_state_changed}
    D -->|Dispatches CustomEvent| F
    F -->|Listens & Reloads| G[App.tsx State Engine]
    G -->|Passes updated arrays| H[ExpenseList Component]
    G -->|Passes updated arrays| I[MonthlySummary Component]
    G -->|Passes updated arrays| J[ExpenseBarChart Component]
```

### Major Components
1. **State Engine (`App.tsx`):** Coordinates global storage synchronisation. Elevates `selectedMonth` state to keep the Monthly Summary and Bar Chart in sync.
2. **Persistence Module (`storage.ts`):** Exposes transactional methods (`getExpenses`, `saveExpenses`, `addExpense`, `deleteExpense`, `exportCSV`). Handles validations and handles browser Blob downloads.
3. **Glassmorphism CSS Engine (`index.css`):** Embeds custom dark mode HSL configurations, animations, responsive grid breakpoints, and visual wrappers.

---

## 4. Project Structure

### Workspace Structure
```text
project/
├── frontend/
│   ├── src/
│   │   ├── features/
│   │   │   └── expenses/
│   │   │       ├── components/
│   │   │       │   ├── ExpenseBarChart.tsx
│   │   │       │   ├── ExpenseForm.tsx
│   │   │       │   ├── ExpenseList.tsx
│   │   │       │   ├── ExportButton.tsx
│   │   │       │   └── MonthlySummary.tsx
│   │   │       ├── services/
│   │   │       │   └── storage.ts
│   │   │       └── types/
│   │   │           └── index.ts
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── main.tsx
│   │   └── vite-env.d.ts
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── tests/
│   ├── F-01/ to F-06/ (Feature-specific QA tests & reports)
│   └── shared/
│       └── mocks/
│           └── storage_mock.ts
├── package.json (Workspace dependencies & scripts)
└── tsconfig.json (Workspace compilation parameters)
```

* **`/frontend/src/features/expenses/components`:** Houses visual React elements representing dashboard widgets.
* **`/frontend/src/features/expenses/services`:** Hosts the core transactional methods and CSV logic.
* **`/tests`:** Hosts QA test suites categorized by Feature ID (F-01 through F-06), containing mocks, test cases, and execution reports.

---

## 5. Module Summary

| Module | Purpose | Key Components | Dependencies |
| ------ | ------- | -------------- | ------------ |
| **Types** | Defines structured types and interfaces for the domain. | [types/index.ts](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/types/index.ts) | None |
| **Storage Service** | Orchestrates schema verification, browser storage accesses, and CSV document creation. | [storage.ts](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/services/storage.ts) | **Types** |
| **Input Form** | Provides validation and formatting during record entry creation. | [ExpenseForm.tsx](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/components/ExpenseForm.tsx) | **Storage Service** |
| **Entries List** | Displays transactions chronologically and exposes deletion triggers. | [ExpenseList.tsx](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/components/ExpenseList.tsx) | **Storage Service** |
| **Summary Table** | Consolidates expenses grouped by category for a selected month. | [MonthlySummary.tsx](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/components/MonthlySummary.tsx) | **Storage Service** |
| **Bar Chart** | Visualizes category column dimensions using scaling proportions. | [ExpenseBarChart.tsx](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/components/ExpenseBarChart.tsx) | **Storage Service** |
| **CSV Exporter** | Handles formatting and initiating the file download. | [ExportButton.tsx](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/components/ExportButton.tsx) | **Storage Service** |

---

## 6. Database Overview

ExpenseSnap contains no relational or server database. The single source of truth is the browser's origin-scoped **`localStorage`**.

### Storage Specification
* **Target Key:** `expensesnap_expenses`
* **JSON Structure:** Array of objects conforming to the `Expense` type:
  
```typescript
export interface Expense {
  id: string;        // UUID v4 identifier
  amount: number;    // Positive float value (rounded to 2 decimal places)
  category: string;  // Predefined or sanitized text tag
  date: string;      // YYYY-MM-DD template date
}
```

* **Size Bounds:** Estimated at ~120 bytes per JSON entry. Holds up to ~1,000 entries safely before approaching standard 5MB browser quota limits.

---

## 7. API Overview

ExpenseSnap is built as a pure client-side application and does not communicate with any external backend APIs. 

* **Authentication:** No backend authentication is required. All session persistence is sandboxed inside the client's local browser domain.
* **Network Requests:** 0 API endpoints. The persistence layer communicates synchronously with `localStorage`.

---

## 8. Environment & Setup

* **Required Environment Variables:** None.
* **Prerequisites:** Node.js (v18.x or above) and npm.

### Installation & Run Steps
1. Navigate to the project root containing `package.json`:
   ```bash
   cd project
   ```
2. Install the necessary node module dependencies:
   ```bash
   npm install
   ```
3. Run the development server (runs Vite locally on port 3000):
   ```bash
   npm run dev
   ```
4. Build the application for production deployment:
   ```bash
   npm run build
   ```

---

## 9. Business Workflows

### 1. Log an Expense
* **Purpose:** Add a business transaction to the tracking system.
* **Steps:**
  1. User fills out the amount, selects a category, and picks a date in [ExpenseForm](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/components/ExpenseForm.tsx).
  2. Clicking "Add Expense" triggers form validation.
  3. The amount is rounded to 2 decimal places, and the category name is sanitized to mitigate stored XSS.
  4. The record is written to storage via [addExpense](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/services/storage.ts#L117-L131).
  5. The storage layer dispatches `expensesnap_state_changed` to trigger reactive UI updates.
* **Validation Rules:**
  * Amount must be numeric, positive, and non-empty.
  * Category must be selected.
  * Date must follow the `YYYY-MM-DD` format (defaults to today if left blank).
* **Expected Outcome:** The form resets, a success toast is shown, and the new transaction appears at the top of the transaction list.

### 2. Delete an Expense
* **Purpose:** Remove an incorrect entry from the records.
* **Steps:**
  1. User clicks the delete button next to a transaction row in the [ExpenseList](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/components/ExpenseList.tsx).
  2. The system requests verification via a standard browser confirm dialog.
  3. Upon confirmation, [deleteExpense](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/services/storage.ts#L136-L141) is called.
  4. The entry is removed from the array, the updated array is saved to `localStorage`, and the state change event is fired to refresh the UI.
* **Expected Outcome:** The item is removed from the transaction list, summary table, and bar chart in under `300ms`.

### 3. Switch Monthly Views
* **Purpose:** View category breakdowns and charts for a specific month.
* **Steps:**
  1. User changes the month dropdown selection inside the [MonthlySummary](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/components/MonthlySummary.tsx) component.
  2. The component invokes the `onMonthChange` state callback.
  3. The elevated `selectedMonth` state in `App.tsx` updates.
  4. Both [MonthlySummary](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/components/MonthlySummary.tsx) and [ExpenseBarChart](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/components/ExpenseBarChart.tsx) receive the updated month state and refresh their data.
* **Expected Outcome:** Visual heights and table totals update to represent only the selected month.

### 4. Export CSV Report
* **Purpose:** Generate a downloadable report for tax purposes.
* **Steps:**
  1. User clicks the **Export CSV** button in the dashboard header.
  2. [exportCSV](file:///d:/vibe%20code/vibe-coading-3/project/frontend/src/features/expenses/services/storage.ts#L147-L190) is triggered.
  3. If storage contains no entries, an error is thrown and an error toast is displayed.
  4. If entries exist, they are serialized, escaping commas and double quotes in category names.
  5. The browser triggers a file download named `expensesnap_export_YYYY-MM-DD.csv` using a Blob URL.
  6. The Blob URL is revoked to prevent memory leaks.
* **Expected Outcome:** A `.csv` file downloads in under `500ms`.

---

## 10. Security & Error Handling

### Security Strategy
* **Stored XSS Mitigation:** The application sanitizes string inputs prior to storage by converting HTML characters into entities (e.g., `<` becomes `&lt;`). Furthermore, UI values are bound to text nodes rather than `dangerouslySetInnerHTML`.
* **CSV Injection Mitigation:** The CSV serializer doubles existing quote characters and wraps strings containing commas or quotes in double quotes. This ensures spreadsheet tools (e.g., Excel) parse the output as plain text rather than executing raw formulas.

### Error Handling Strategy
* **Storage Quota Failures:** If `localStorage` write actions fail (due to private browsing limitations or quota exhaustion), the operations catch the exception and display a user-facing toast alert: `"Storage unavailable. Please clear some data."`
* **JSON Corruption:** If `localStorage` data becomes corrupted, the system falls back to an empty array (`[]`) and logs a console warning in development mode.

| Scenario | Expected Behavior |
| -------- | ----------------- |
| **Quota Exceeded** | Captures write exceptions and displays a toast alert without losing form data. |
| **JSON Corruption** | Falls back to an empty array and logs a console warning in development mode. |
| **Invalid Fields** | Highlights the invalid input fields and displays inline validation errors. |
| **Empty Export** | Blocks file generation and displays a toast alert: `"No expenses to export."` |

---

## 11. Testing Overview

ExpenseSnap uses **Jest** and **React Testing Library** for automated testing. Test suites mirror the implemented features and verify edge cases, UI interactions, and security requirements.

| Test Type | Coverage | Tools |
| --------- | -------- | ----- |
| **Smoke Tests** | Happy-path rendering checks for all components and buttons. | Jest, React Testing Library |
| **Functional Tests** | Form validation, input bounds, and toast auto-dismiss timers. | Jest, React Testing Library |
| **Integration Tests** | Event bus communication and CSV serialization escaping. | Jest, React Testing Library, JSDOM |
| **Security Tests** | XSS output encoding and CSV injection prevention. | Jest, React Testing Library |
| **Performance Tests** | Serialization runtimes under 1,000 mock items. | Jest |

### Test Commands
* **Execute all tests:**
  ```bash
  npm run test
  ```
* **Execute tests for a specific feature (e.g., F-06):**
  ```bash
  npx jest project/tests/F-06
  ```

---

## 12. Deployment & Operations

### Deployment Process
Since ExpenseSnap is a client-side static web application, it can be deployed to any static site hosting provider (e.g., Vercel, Netlify, GitHub Pages, or AWS S3).

1. Build the production package assets locally:
   ```bash
   npm run build
   ```
2. Deploy the generated output folder (`/project/frontend/dist` or Vite build target) to your hosting provider.

### Monitoring & Operations
* **Client Logging:** Production builds do not log data to the browser console.
* **Rollback Strategy:** To rollback a deployment, simply redeploy the previous stable static build assets.

---

## 13. Known Limitations & Future Enhancements

| Type | Description | Priority |
| ---- | ----------- | -------- |
| **Limitation** | **Concurrent Tab Sync:** Mutating data in one tab does not automatically synchronize other open tabs in real time. | Medium |
| **Limitation** | **Storage Quota:** Browser limits local persistence to ~5MB (~1,000 entries). | Low |
| **Enhancement** | **Sync to Cloud:** Implement optional cloud backup or sync endpoints for multi-device support. | High |
| **Enhancement** | **Custom Categories:** Allow users to create custom categories beyond the predefined list. | Medium |

---

## 14. Troubleshooting Guide

| Issue | Resolution |
| ----- | ---------- |
| **Stale Dashboard Data** | Ensure the CustomEvent subscriber on `window` is active. Refresh the page to reload data. |
| **Quota Exceeded Error** | Clean up space by deleting older transactions or clearing the browser cache. |
| **CSV Parsing Errors in Excel** | Ensure that categories containing special characters were correctly escaped using double quotes. |
| **Compilation Failures** | Ensure your `tsconfig.json` contains `"jsx": "react-jsx"`. |

---

## 15. Developer Quick Start

Ready to contribute? Follow these steps to get started:

1. **Install dependencies:**
   ```bash
   cd project
   npm install
   ```
2. **Run the application:**
   ```bash
   npm run dev
   ```
3. **Execute the test suites:**
   ```bash
   npm run test
   ```
4. **Build the production assets:**
   ```bash
   npm run build
   ```
