import React from 'react';
import { Expense } from '../types';

interface ExpenseBarChartProps {
  expenses: Expense[];
  selectedMonth: string;
}

export const ExpenseBarChart: React.FC<ExpenseBarChartProps> = ({ expenses, selectedMonth }) => {
  // Filter expenses matching the selected month
  const monthlyExpenses = expenses.filter((e) => e.date.startsWith(selectedMonth));

  // Aggregate totals by category
  const categoryTotals = monthlyExpenses.reduce<Record<string, number>>((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const data = Object.entries(categoryTotals).map(([category, amount]) => ({
    category,
    amount: Math.round(amount * 100) / 100,
  })).sort((a, b) => b.amount - a.amount); // Sort descending by amount

  if (monthlyExpenses.length === 0) {
    return (
      <div className="glass-card" id="expense-chart-container">
        <h2 className="card-title">Monthly Analysis</h2>
        <div className="dashboard-placeholder" id="empty-state-chart" style={{ padding: '4.5rem 1.5rem' }}>
          <p>No data to display.</p>
        </div>
      </div>
    );
  }

  const maxAmount = Math.max(...data.map((d) => d.amount), 1);

  return (
    <div className="glass-card" id="expense-chart-container">
      <h2 className="card-title" style={{ marginBottom: '2.5rem' }}>Monthly Analysis</h2>
      
      {/* Custom Flex Column Bar Chart */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-around',
          height: '240px',
          paddingBottom: '0.75rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          gap: '1rem',
        }}
      >
        {data.map((item) => {
          // Proportional bar scaling (max height of 160px for visual balance)
          const barHeight = (item.amount / maxAmount) * 160;
          return (
            <div
              key={item.category}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                flex: 1,
                gap: '0.5rem',
                height: '100%',
                justifyContent: 'flex-end',
              }}
            >
              {/* Value Label above Bar */}
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'hsl(var(--text-muted))' }}>
                ${item.amount.toFixed(2)}
              </span>
              
              {/* Vertical Column Bar */}
              <div
                style={{
                  width: '100%',
                  maxWidth: '36px',
                  height: `${barHeight}px`,
                  background: 'linear-gradient(to top, hsl(var(--accent-primary)) 0%, hsl(var(--accent-secondary)) 100%)',
                  borderRadius: '6px 6px 0 0',
                  boxShadow: '0 4px 15px hsl(var(--accent-primary) / 0.12)',
                  transition: 'height 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                title={`${item.category}: $${item.amount.toFixed(2)}`}
              />
              
              {/* X-axis Label */}
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  color: 'hsl(var(--text-main))',
                  textOverflow: 'ellipsis',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  maxWidth: '50px',
                  marginTop: '0.2rem',
                }}
              >
                {item.category}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExpenseBarChart;
