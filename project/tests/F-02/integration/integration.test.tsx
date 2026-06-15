import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseForm from '../../../frontend/src/features/expenses/components/ExpenseForm';
import { addExpense } from '../../../frontend/src/features/expenses/services/storage';

jest.mock('../../../frontend/src/features/expenses/services/storage', () => ({
  addExpense: jest.fn(),
}));

describe('F-02 Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('TC-INT-02-01: Submitting valid form calls addExpense from the persistence service layer', async () => {
    render(<ExpenseForm />);
    const amountInput = screen.getByLabelText(/amount/i);
    const categorySelect = screen.getByLabelText(/category/i);
    const dateInput = screen.getByLabelText(/date/i);
    const submitBtn = screen.getByRole('button', { name: /add expense/i });

    fireEvent.change(amountInput, { target: { value: '45.50' } });
    fireEvent.change(categorySelect, { target: { value: 'Utilities' } });
    fireEvent.change(dateInput, { target: { value: '2026-06-14' } });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(addExpense).toHaveBeenCalledWith({
        amount: 45.50,
        category: 'Utilities',
        date: '2026-06-14',
      });
    });
  });
});
