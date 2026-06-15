import React from 'react';
import { Expense } from '../types';
import { deleteExpense } from '../services/storage';

interface ExpenseListProps {
  expenses: Expense[];
}

export const ExpenseList: React.FC<ExpenseListProps> = ({ expenses }) => {
  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      deleteExpense(id);
    }
  };

  // Sort expenses by date (newest first)
  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (expenses.length === 0) {
    return (
      <div className="glass-card" id="expense-list-container">
        <h2 className="card-title">Recent Entries</h2>
        <div className="dashboard-placeholder" id="empty-state-list">
          <p>No expenses yet. Add one above!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card" id="expense-list-container">
      <h2 className="card-title">Recent Entries</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: 'hsl(var(--text-muted))', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <th style={{ padding: '0.75rem 1rem' }}>Date</th>
              <th style={{ padding: '0.75rem 1rem' }}>Category</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Amount</th>
              <th style={{ padding: '0.75rem 1rem', textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedExpenses.map((expense) => (
              <tr key={expense.id} className="expense-row" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', fontSize: '0.95rem' }}>
                <td style={{ padding: '1rem' }}>{expense.date}</td>
                <td style={{ padding: '1rem', fontWeight: 500 }}>{expense.category}</td>
                <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 600 }}>
                  ${expense.amount.toFixed(2)}
                </td>
                <td style={{ padding: '1rem', textAlign: 'center' }}>
                  <button
                    onClick={() => handleDelete(expense.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'hsl(var(--status-error))',
                      cursor: 'pointer',
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      outline: 'none',
                      transition: 'opacity 0.2s ease',
                      padding: '4px 8px',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.7')}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                    title="Delete entry"
                    id={`btn-delete-${expense.id}`}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpenseList;
