import React, { useState, useEffect } from 'react';
import { Expense } from '../types';

interface MonthlySummaryProps {
  expenses: Expense[];
  selectedMonth: string;
  onMonthChange: (month: string) => void;
}

export const MonthlySummary: React.FC<MonthlySummaryProps> = ({
  expenses,
  selectedMonth,
  onMonthChange,
}) => {
  const getTodayMonthString = (): string => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`; // YYYY-MM
  };

  // Determine unique months with data
  const uniqueMonths = Array.from(
    new Set(expenses.map((e) => e.date.substring(0, 7)))
  );

  // Combine current month and historical months, sort descending
  const monthOptions = Array.from(
    new Set([getTodayMonthString(), ...uniqueMonths])
  ).sort((a, b) => b.localeCompare(a));


  if (expenses.length === 0) {
    return (
      <div className="glass-card" id="monthly-summary-container">
        <h2 className="card-title">Monthly Summary</h2>
        <div className="dashboard-placeholder" id="empty-state-summary-all">
          <p>No expenses yet. Add one above!</p>
        </div>
      </div>
    );
  }

  // Filter expenses matching the selected month
  const monthlyExpenses = expenses.filter((e) => e.date.startsWith(selectedMonth));

  // Aggregate totals by category
  const categoryTotalsMap = monthlyExpenses.reduce<Record<string, number>>((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const categoryTotalsList = Object.entries(categoryTotalsMap).map(([category, amount]) => ({
    category,
    amount: Math.round(amount * 100) / 100,
  }));

  // Calculate grand total
  const grandTotal = Object.values(categoryTotalsMap).reduce((sum, val) => sum + val, 0);
  const roundedGrandTotal = Math.round(grandTotal * 100) / 100;

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onMonthChange(e.target.value);
  };

  return (
    <div className="glass-card" id="monthly-summary-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 className="card-title" style={{ margin: 0 }}>Monthly Summary</h2>
        
        {/* Month Selector */}
        <select
          id="month-selector"
          value={selectedMonth}
          onChange={handleMonthChange}
          className="form-select"
          style={{ width: 'auto', padding: '0.4rem 1rem', fontSize: '0.9rem' }}
        >
          {monthOptions.map((m) => {
            // Format YYYY-MM to readable text e.g., "June 2026"
            const [year, month] = m.split('-');
            const dateObj = new Date(parseInt(year), parseInt(month) - 1, 1);
            const label = dateObj.toLocaleDateString('default', { month: 'long', year: 'numeric' });
            return (
              <option key={m} value={m}>
                {label}
              </option>
            );
          })}
        </select>
      </div>

      {monthlyExpenses.length === 0 ? (
        <div className="dashboard-placeholder" id="empty-state-summary-month" style={{ padding: '2.5rem 1rem' }}>
          <p>No expenses for this month.</p>
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: 'hsl(var(--text-muted))', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <th style={{ padding: '0.75rem 1rem' }}>Category</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Total Amount</th>
              </tr>
            </thead>
            <tbody>
              {categoryTotalsList.map((item) => (
                <tr key={item.category} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', fontSize: '0.95rem' }}>
                  <td style={{ padding: '1rem', fontWeight: 500 }}>{item.category}</td>
                  <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 600 }}>
                    ${item.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ color: 'hsl(var(--text-main))', fontWeight: 700, fontSize: '1rem', borderTop: '2px solid rgba(255, 255, 255, 0.15)' }}>
                <td style={{ padding: '1.2rem 1rem' }}>Grand Total</td>
                <td style={{ padding: '1.2rem 1rem', textAlign: 'right', color: 'hsl(var(--accent-secondary))' }}>
                  ${roundedGrandTotal.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
};

export default MonthlySummary;
