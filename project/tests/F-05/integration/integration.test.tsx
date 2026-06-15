import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseBarChart from '../../../frontend/src/features/expenses/components/ExpenseBarChart';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

describe('F-05 Integration Tests', () => {
  test('TC-INT-05-01: Changing selectedMonth prop updates the rendered chart values reactively (month sync)', () => {
    const { rerender } = render(
      <ExpenseBarChart expenses={testData.multiCategoryExpenses as Expense[]} selectedMonth="2026-06" />
    );

    // June data is active
    expect(screen.getByText('Travel')).toBeInTheDocument();
    expect(screen.getByText('$150.00')).toBeInTheDocument();
    expect(screen.queryByText('Utilities')).toBeNull();

    // Rerender with May selected
    rerender(
      <ExpenseBarChart expenses={testData.multiCategoryExpenses as Expense[]} selectedMonth="2026-05" />
    );

    // May data should be active
    expect(screen.getByText('Utilities')).toBeInTheDocument();
    expect(screen.getByText('$200.00')).toBeInTheDocument();
    expect(screen.queryByText('Travel')).toBeNull();
  });
});
