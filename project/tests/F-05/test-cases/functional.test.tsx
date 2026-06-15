import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseBarChart from '../../../frontend/src/features/expenses/components/ExpenseBarChart';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

describe('F-05 Functional Validation Tests', () => {
  test('TC-FUN-05-01: Renders category column bars correctly for active months', () => {
    render(<ExpenseBarChart expenses={testData.multiCategoryExpenses as Expense[]} selectedMonth="2026-06" />);
    
    // Consolidated values Travel ($150.00), Food ($100.00)
    expect(screen.getByText('Travel')).toBeInTheDocument();
    expect(screen.getByText('$150.00')).toBeInTheDocument();

    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('$100.00')).toBeInTheDocument();
    
    // Utilities should not display (May entry)
    expect(screen.queryByText('Utilities')).toBeNull();
  });

  test('TC-FUN-05-02: Renders single category correctly without layout or JS errors', () => {
    expect(() => {
      render(<ExpenseBarChart expenses={testData.singleCategoryExpense as Expense[]} selectedMonth="2026-06" />);
    }).not.toThrow();

    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('$120.00')).toBeInTheDocument();
  });
});
