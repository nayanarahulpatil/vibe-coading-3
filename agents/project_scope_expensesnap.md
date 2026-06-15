# Project Scope

**Project:** ExpenseSnap
**Date:** 2026-06-14
**Version:** 1.0
**References:** prd_expensesnap.md · kpi_expensesnap.md

---

## 1. Goal & Problem Statement

* **The Problem:** A freelancer manually tracks expenses in a notebook, making it impossible to generate accurate monthly summaries or exportable records quickly.
* **The Solution:** A browser-based expense tracker built in React + TypeScript that lets the user log, visualise, and export expenses with zero backend setup.

---

## 2. Tech Stack

* **Frontend:** React, Tailwind CSS, TypeScript

---

## 3. Core Features & Acceptance Criteria

| Feature Number | Feature Name | Description | Acceptance Criteria |
| --- | --- | --- | --- |
| F-01 | Add Expense | Form with amount (number), category (dropdown), and date (date-picker) fields. Validates all inputs before saving to localStorage. | GIVEN valid inputs, WHEN "Add" is clicked, THEN entry appears in list + summary updates within 300ms. Invalid inputs show inline errors and do not save. |
| F-02 | Expense List (Read) | Displays all stored expenses in a scrollable list showing date, category, and amount. Reflects current localStorage state on load and after each mutation. | GIVEN expenses exist, WHEN page loads or entry is added/deleted, THEN list shows 100% of stored entries in correct order. |
| F-03 | Delete Expense | Each list row has a delete action. Removes entry from localStorage by UUID and triggers refresh of list, summary, and chart. | GIVEN an expense exists, WHEN delete is triggered, THEN entry is removed from list, summary, and chart within 300ms. Entry does not reappear after page reload. |
| F-04 | Monthly Summary View | Aggregates expense totals grouped by month and category. Displays as a structured table. Recalculates on every add/delete. | GIVEN multiple entries across categories, WHEN summary is viewed, THEN displayed totals match arithmetic sum of stored entries with 0 discrepancies. |
| F-05 | Bar Chart Visualisation | Renders a bar chart of expense totals per category for the current month. Updates in real time on add/delete. Handles 1 to N categories without layout errors. | GIVEN ≥ 1 category of expenses, WHEN chart is rendered, THEN each bar accurately reflects its category total; chart re-renders within ≤ 300ms of any data change. |
| F-06 | CSV Export | Single button serialises all localStorage entries to CSV (columns: date, category, amount) and triggers browser file download. Guards against empty-state export. | GIVEN expenses exist, WHEN "Export CSV" is clicked, THEN download begins within ≤ 500ms with 100% of entries and correct column schema. GIVEN 0 entries, THEN alert shows "No expenses to export." — no file downloaded. |

---

## 4. UI/UX Standards

* **Theme & Style:** Dark Mode, Glassmorphism, Curated HSL colour palette
* **Layout:** Mobile-first, responsive grid, micro-animations

---

## 5. Out of Scope

* User authentication / login / session management
* Multi-user support or shared expense views
* Backend server or REST API (all data in localStorage only)
* Bank / payment gateway integrations
* Recurring expense automation
* Mobile native application (iOS / Android)
* Invoice generation
* Multi-currency support
* Tax-rate calculations
* Data backup, cloud sync, or export formats other than CSV
