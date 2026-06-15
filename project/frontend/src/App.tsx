import React, { useState, useEffect } from 'react';
import ExpenseForm from './features/expenses/components/ExpenseForm';
import ExpenseList from './features/expenses/components/ExpenseList';
import MonthlySummary from './features/expenses/components/MonthlySummary';
import ExpenseBarChart from './features/expenses/components/ExpenseBarChart';
import ExportButton from './features/expenses/components/ExportButton';
import { getExpenses, STATE_CHANGE_EVENT } from './features/expenses/services/storage';
import { Expense } from './features/expenses/types';

export const App: React.FC = () => {
  const getTodayMonthString = (): string => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`; // YYYY-MM
  };

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<string>(getTodayMonthString());

  useEffect(() => {
    // Initial data load
    setExpenses(getExpenses());

    const handleStateChange = () => {
      setExpenses(getExpenses());
    };

    // Reactively refresh lists/charts on modifications
    if (typeof window !== 'undefined') {
      window.addEventListener(STATE_CHANGE_EVENT, handleStateChange);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener(STATE_CHANGE_EVENT, handleStateChange);
      }
    };
  }, []);

  return (
    <div className="app-container">
      <header className="app-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem', textAlign: 'left', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '1.5rem', marginBottom: '2.5rem' }}>
        <div>
          <h1 className="app-title" style={{ margin: 0 }}>ExpenseSnap</h1>
          <p className="app-subtitle">Sleek, lightweight freelance expense tracking</p>
        </div>
        <ExportButton />
      </header>

      <main className="dashboard-grid">
        {/* F-02 Add Expense Form */}
        <section>
          <ExpenseForm />
        </section>

        {/* Dashboard Grid Content */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* F-05 Bar Chart */}
          <ExpenseBarChart expenses={expenses} selectedMonth={selectedMonth} />
          
          {/* F-04 Monthly Summary View */}
          <MonthlySummary
            expenses={expenses}
            selectedMonth={selectedMonth}
            onMonthChange={setSelectedMonth}
          />
          
          {/* F-03 Expense List */}
          <ExpenseList expenses={expenses} />
        </section>
      </main>
    </div>
  );
};

export default App;
