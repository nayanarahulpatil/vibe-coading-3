import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseBarChart from '../../../frontend/src/features/expenses/components/ExpenseBarChart';
import { Expense } from '../../../frontend/src/features/expenses/types';

describe('F-05 Regression Tests', () => {
  test('TC-REG-05-01: Displays empty state placeholder when selected month contains zero entries', () => {
    render(<ExpenseBarChart expenses={[]} selectedMonth="2026-06" />);
    expect(screen.getByText('No data to display.')).toBeInTheDocument();
  });

  test('TC-REG-05-02: Column heights are scaled proportionally based on highest amount', () => {
    const expenses: Expense[] = [
      { id: '1', amount: 100.00, category: 'Food', date: '2026-06-12' },
      { id: '2', amount: 50.00, category: 'Travel', date: '2026-06-14' }, // Half of Food
    ];

    render(<ExpenseBarChart expenses={expenses} selectedMonth="2026-06" />);

    // Columns are divs. Food should be 160px height (max scaled), Travel should be 80px (proportional).
    // Let's retrieve by title attribute
    const foodBar = screen.getByTitle('Food: $100.00');
    const travelBar = screen.getByTitle('Travel: $50.00');

    expect(foodBar.style.height).toBe('160px');
    expect(travelBar.style.height).toBe('80px');
  });
});
