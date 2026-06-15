import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseForm from '../../../frontend/src/features/expenses/components/ExpenseForm';
import testData from '../test-data/test_data.json';

describe('F-02 Functional Validation Tests', () => {
  test('TC-FUN-02-01: Form renders all required input controls and submission trigger button', () => {
    render(<ExpenseForm />);
    expect(screen.getByLabelText(/amount/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/category/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add expense/i })).toBeInTheDocument();
  });

  test('TC-FUN-02-02: Renders inline error warning when amount field is empty', async () => {
    render(<ExpenseForm />);
    const submitBtn = screen.getByRole('button', { name: /add expense/i });
    fireEvent.click(submitBtn);

    const amountError = await screen.findByText('Amount is required.');
    expect(amountError).toBeInTheDocument();
  });

  test('TC-FUN-02-03: Renders warning on non-numeric or negative amount inputs', async () => {
    render(<ExpenseForm />);
    const amountInput = screen.getByLabelText(/amount/i);
    const submitBtn = screen.getByRole('button', { name: /add expense/i });

    // Negative Amount
    fireEvent.change(amountInput, { target: { value: testData.invalidSubmissions.negativeAmount.amount } });
    fireEvent.click(submitBtn);
    expect(await screen.findByText('Enter a valid positive amount.')).toBeInTheDocument();

    // Non-numeric Amount
    fireEvent.change(amountInput, { target: { value: testData.invalidSubmissions.nonNumericAmount.amount } });
    fireEvent.click(submitBtn);
    expect(await screen.findByText('Enter a valid positive amount.')).toBeInTheDocument();
  });

  test('TC-FUN-02-04: Renders inline warning when category is not selected', async () => {
    render(<ExpenseForm />);
    const amountInput = screen.getByLabelText(/amount/i);
    const submitBtn = screen.getByRole('button', { name: /add expense/i });

    fireEvent.change(amountInput, { target: { value: '50' } });
    fireEvent.click(submitBtn);

    const categoryError = await screen.findByText('Please select a category.');
    expect(categoryError).toBeInTheDocument();
  });

  test('TC-FUN-02-05: Form fields reset correctly on successful submissions', async () => {
    render(<ExpenseForm />);
    const amountInput = screen.getByLabelText(/amount/i);
    const categorySelect = screen.getByLabelText(/category/i);
    const submitBtn = screen.getByRole('button', { name: /add expense/i });

    fireEvent.change(amountInput, { target: { value: '100' } });
    fireEvent.change(categorySelect, { target: { value: 'Food' } });
    fireEvent.click(submitBtn);

    // Wait for submission reset
    await screen.findByText('Expense added successfully!');
    expect(amountInput).toHaveValue(null);
    expect(categorySelect).toHaveValue('');
  });
});
