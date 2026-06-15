import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseList from '../../../frontend/src/features/expenses/components/ExpenseList';
import { deleteExpense } from '../../../frontend/src/features/expenses/services/storage';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

jest.mock('../../../frontend/src/features/expenses/services/storage', () => ({
  deleteExpense: jest.fn(),
}));

describe('F-03 Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    window.confirm = jest.fn(() => true);
  });

  test('TC-INT-03-01: Confirming delete prompt calls deleteExpense from storage persistence layer', () => {
    render(<ExpenseList expenses={testData.singleExpense as Expense[]} />);
    const deleteBtn = screen.getByRole('button', { name: /delete/i });

    fireEvent.click(deleteBtn);
    expect(deleteExpense).toHaveBeenCalledWith('e44d320d-74d1-4db8-b570-36a4f9a464c1');
  });

  test('TC-INT-03-02: Cancelling delete prompt prevents calling deleteExpense', () => {
    window.confirm = jest.fn(() => false);
    render(<ExpenseList expenses={testData.singleExpense as Expense[]} />);
    const deleteBtn = screen.getByRole('button', { name: /delete/i });

    fireEvent.click(deleteBtn);
    expect(deleteExpense).not.toHaveBeenCalled();
  });
});
