import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseForm from '../../../frontend/src/features/expenses/components/ExpenseForm';
import { addExpense } from '../../../frontend/src/features/expenses/services/storage';
import testData from '../test-data/test_data.json';

jest.mock('../../../frontend/src/features/expenses/services/storage', () => ({
  addExpense: jest.fn(),
}));

describe('F-02 Regression Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('TC-REG-02-01: Correctly rounds/truncates amounts to 2 decimal places before saving', async () => {
    render(<ExpenseForm />);
    const amountInput = screen.getByLabelText(/amount/i);
    const categorySelect = screen.getByLabelText(/category/i);
    const submitBtn = screen.getByRole('button', { name: /add expense/i });

    // Rounding input 1: 100.555 -> expected 100.56
    fireEvent.change(amountInput, { target: { value: testData.roundingInputs[0].input } });
    fireEvent.change(categorySelect, { target: { value: 'Food' } });
    fireEvent.click(submitBtn);
    
    await waitFor(() => {
      expect(addExpense).toHaveBeenLastCalledWith(expect.objectContaining({
        amount: testData.roundingInputs[0].expected
      }));
    });

    // Rounding input 2: 45.123 -> expected 45.12
    fireEvent.change(amountInput, { target: { value: testData.roundingInputs[1].input } });
    fireEvent.change(categorySelect, { target: { value: 'Food' } });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(addExpense).toHaveBeenLastCalledWith(expect.objectContaining({
        amount: testData.roundingInputs[1].expected
      }));
    });
  });

  test('TC-REG-02-02: Double-submit prevention disables submission trigger button during submit operations', async () => {
    render(<ExpenseForm />);
    const amountInput = screen.getByLabelText(/amount/i);
    const categorySelect = screen.getByLabelText(/category/i);
    const submitBtn = screen.getByRole('button', { name: /add expense/i });

    fireEvent.change(amountInput, { target: { value: '10' } });
    fireEvent.change(categorySelect, { target: { value: 'Travel' } });
    
    // Trigger submit
    fireEvent.click(submitBtn);
    expect(submitBtn).toBeDisabled();
  });

  test('TC-REG-02-03: Displays storage-limit notification toast when F-01 persistence throws error', async () => {
    (addExpense as jest.Mock).mockImplementation(() => {
      throw new Error('Storage unavailable. Please clear some data.');
    });

    render(<ExpenseForm />);
    const amountInput = screen.getByLabelText(/amount/i);
    const categorySelect = screen.getByLabelText(/category/i);
    const submitBtn = screen.getByRole('button', { name: /add expense/i });

    fireEvent.change(amountInput, { target: { value: '10' } });
    fireEvent.change(categorySelect, { target: { value: 'Utilities' } });
    fireEvent.click(submitBtn);

    // Verify error toast display
    const errorToast = await screen.findByText('Storage unavailable. Please clear some data.');
    expect(errorToast).toBeInTheDocument();
  });
});
