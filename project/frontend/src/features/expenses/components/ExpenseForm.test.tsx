import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseForm from './ExpenseForm';
import { addExpense } from '../services/storage';

// Mock F-01 persistence layer function
jest.mock('../services/storage', () => ({
  addExpense: jest.fn(),
}));

describe('ExpenseForm Component Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders form elements correctly', () => {
    render(<ExpenseForm />);
    expect(screen.getByLabelText(/amount/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/category/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add expense/i })).toBeInTheDocument();
  });

  test('validates inputs and renders validation messages on empty submit', async () => {
    render(<ExpenseForm />);
    const submitBtn = screen.getByRole('button', { name: /add expense/i });
    
    fireEvent.click(submitBtn);

    expect(await screen.findByText('Amount is required.')).toBeInTheDocument();
    expect(await screen.findByText('Please select a category.')).toBeInTheDocument();
    expect(addExpense).not.toHaveBeenCalled();
  });

  test('validates negative amount input and shows warning', async () => {
    render(<ExpenseForm />);
    const amountInput = screen.getByLabelText(/amount/i);
    const submitBtn = screen.getByRole('button', { name: /add expense/i });

    fireEvent.change(amountInput, { target: { value: '-25.50' } });
    fireEvent.click(submitBtn);

    expect(await screen.findByText('Enter a valid positive amount.')).toBeInTheDocument();
    expect(addExpense).not.toHaveBeenCalled();
  });

  test('successful submit calls addExpense and resets form', async () => {
    render(<ExpenseForm />);
    const amountInput = screen.getByLabelText(/amount/i);
    const categorySelect = screen.getByLabelText(/category/i);
    const submitBtn = screen.getByRole('button', { name: /add expense/i });

    fireEvent.change(amountInput, { target: { value: '150.00' } });
    fireEvent.change(categorySelect, { target: { value: 'Travel' } });
    
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(addExpense).toHaveBeenCalledWith({
        amount: 150.00,
        category: 'Travel',
        date: expect.any(String),
      });
    });

    expect(amountInput).toHaveValue(null); // Cleared
    expect(categorySelect).toHaveValue(''); // Reset
  });
});
