import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseList from '../../../frontend/src/features/expenses/components/ExpenseList';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

describe('F-03 Security & Performance Checks', () => {
  test('TC-SEC-03-01: Category rendering uses safe text encoding to preventStored XSS execution', () => {
    render(<ExpenseList expenses={testData.xssExpense as Expense[]} />);
    
    // Category column should render XSS payload as pure text.
    // Querying by text should find it, proving it is rendered as text nodes rather than parsed HTML.
    const cell = screen.getByText('<img src=x onerror=alert(1)>');
    expect(cell).toBeInTheDocument();
  });
});
