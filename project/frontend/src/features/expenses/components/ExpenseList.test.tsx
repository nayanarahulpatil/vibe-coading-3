import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseList from './ExpenseList';
import { Expense } from '../types';
import { deleteExpense } from '../services/storage';

jest.mock('../services/storage', () => ({
  deleteExpense: jest.fn(),
}));

describe('ExpenseList Component Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.confirm = jest.fn(() => true); // Auto-approve confirmation dialog
  });

  const mockExpenses: Expense[] = [
    { id: '1', amount: 50.00, category: 'Food', date: '2026-06-12' },
    { id: '2', amount: 120.50, category: 'Travel', date: '2026-06-14' },
    { id: '3', amount: 30.00, category: 'Utilities', date: '2026-06-13' },
  ];

  test('renders empty state message when list is empty', () => {
    render(<ExpenseList expenses={[]} />);
    expect(screen.getByText('No expenses yet. Add one above!')).toBeInTheDocument();
  });

  test('renders list rows sorted by date newest first', () => {
    render(<ExpenseList expenses={mockExpenses} />);
    
    const rows = screen.getAllByRole('row');
    // Header is row 0, data rows are 1, 2, 3
    expect(rows).toHaveLength(4);
    
    // Newest first should be 2026-06-14 (Travel, $120.50)
    expect(rows[1]).toHaveTextContent('2026-06-14');
    expect(rows[1]).toHaveTextContent('Travel');
    expect(rows[1]).toHaveTextContent('$120.50');

    // Second should be 2026-06-13 (Utilities, $30.00)
    expect(rows[2]).toHaveTextContent('2026-06-13');
    expect(rows[2]).toHaveTextContent('Utilities');
    expect(rows[2]).toHaveTextContent('$30.00');

    // Last should be 2026-06-12 (Food, $50.00)
    expect(rows[3]).toHaveTextContent('2026-06-12');
    expect(rows[3]).toHaveTextContent('Food');
    expect(rows[3]).toHaveTextContent('$50.00');
  });

  test('clicking delete prompts confirm dialog and triggers deleteExpense', () => {
    render(<ExpenseList expenses={[mockExpenses[0]]} />);
    const deleteBtn = screen.getByRole('button', { name: /delete/i });

    fireEvent.click(deleteBtn);

    expect(window.confirm).toHaveBeenCalledWith('Are you sure you want to delete this expense?');
    expect(deleteExpense).toHaveBeenCalledWith('1');
  });

  test('cancelling delete dialog does not call deleteExpense', () => {
    window.confirm = jest.fn(() => false); // Reject confirmation dialog
    render(<ExpenseList expenses={[mockExpenses[0]]} />);
    
    const deleteBtn = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteBtn);

    expect(deleteExpense).not.toHaveBeenCalled();
  });
});
