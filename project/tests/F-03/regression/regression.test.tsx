import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseList from '../../../frontend/src/features/expenses/components/ExpenseList';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

describe('F-03 Regression Tests', () => {
  test('TC-REG-03-01: Correctly renders empty state warning when the last entry is deleted', () => {
    const { rerender } = render(<ExpenseList expenses={testData.singleExpense as Expense[]} />);
    expect(screen.getByText('Food')).toBeInTheDocument();

    // Rerender with empty array
    rerender(<ExpenseList expenses={[]} />);
    expect(screen.queryByText('Food')).not.toThrow();
    expect(screen.getByText('No expenses yet. Add one above!')).toBeInTheDocument();
  });

  test('TC-REG-03-02: Deletion of single entry does not affect remaining entries order or content', () => {
    const { rerender } = render(<ExpenseList expenses={testData.unsortedExpenses as Expense[]} />);
    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('Travel')).toBeInTheDocument();
    expect(screen.getByText('Utilities')).toBeInTheDocument();

    // Remove Food item from list
    const remaining = [testData.unsortedExpenses[1], testData.unsortedExpenses[2]] as Expense[];
    rerender(<ExpenseList expenses={remaining} />);

    expect(screen.queryByText('Food')).toBeNull();
    expect(screen.getByText('Travel')).toBeInTheDocument();
    expect(screen.getByText('Utilities')).toBeInTheDocument();
  });
});
