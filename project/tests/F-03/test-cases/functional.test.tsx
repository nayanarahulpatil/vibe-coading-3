import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseList from '../../../frontend/src/features/expenses/components/ExpenseList';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

describe('F-03 Functional Validation Tests', () => {
  beforeEach(() => {
    window.confirm = jest.fn(() => true);
  });

  test('TC-FUN-03-01: Table headers render with Date, Category, Amount, and Actions columns', () => {
    render(<ExpenseList expenses={[]} />);
    // When empty, it renders empty state placeholder but let's mount with one element to see columns
    render(<ExpenseList expenses={testData.singleExpense as Expense[]} />);
    
    expect(screen.getByText('Date')).toBeInTheDocument();
    expect(screen.getByText('Category')).toBeInTheDocument();
    expect(screen.getByText('Amount')).toBeInTheDocument();
    expect(screen.getByText('Actions')).toBeInTheDocument();
  });

  test('TC-FUN-03-02: Sorts list of expenses chronologically with newest first', () => {
    render(<ExpenseList expenses={testData.unsortedExpenses as Expense[]} />);
    
    const rows = screen.getAllByRole('row');
    // Header row is index 0
    expect(rows[1]).toHaveTextContent('2026-06-14'); // Travel (Newest)
    expect(rows[2]).toHaveTextContent('2026-06-13'); // Food
    expect(rows[3]).toHaveTextContent('2026-06-12'); // Utilities (Oldest)
  });

  test('TC-FUN-03-03: Displays empty state placeholder when list contains zero items', () => {
    render(<ExpenseList expenses={[]} />);
    expect(screen.getByText('No expenses yet. Add one above!')).toBeInTheDocument();
  });

  test('TC-FUN-03-04: Clicking delete displays confirmation prompt', () => {
    render(<ExpenseList expenses={testData.singleExpense as Expense[]} />);
    const deleteBtn = screen.getByRole('button', { name: /delete/i });
    
    fireEvent.click(deleteBtn);
    expect(window.confirm).toHaveBeenCalledWith('Are you sure you want to delete this expense?');
  });
});
