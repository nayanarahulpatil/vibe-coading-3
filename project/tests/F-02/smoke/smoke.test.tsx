import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseForm from '../../../frontend/src/features/expenses/components/ExpenseForm';
import { addExpense } from '../../../frontend/src/features/expenses/services/storage';

jest.mock('../../../frontend/src/features/expenses/services/storage', () => ({
  addExpense: jest.fn(),
}));

describe('F-02 Smoke Tests', () => {
  test('TC-SMK-02-01: Happy Path — Successful entry log resets form fields and triggers alert display', async () => {
    render(<ExpenseForm />);
    const amountInput = screen.getByLabelText(/amount/i);
    const categorySelect = screen.getByLabelText(/category/i);
    const submitBtn = screen.getByRole('button', { name: /add expense/i });

    // 1. Inputs valid profile parameters
    fireEvent.change(amountInput, { target: { value: '88.50' } });
    fireEvent.change(categorySelect, { target: { value: 'Travel' } });
    
    // 2. Submit form
    fireEvent.click(submitBtn);

    // 3. Verifies alert toast displays
    const successToast = await screen.findByText('Expense added successfully!');
    expect(successToast).toBeInTheDocument();

    // 4. Verifies fields reset back to defaults
    expect(amountInput).toHaveValue(null);
    expect(categorySelect).toHaveValue('');
  });
});
