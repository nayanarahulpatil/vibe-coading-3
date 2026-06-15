import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseList from '../../../frontend/src/features/expenses/components/ExpenseList';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

describe('F-03 Smoke Tests', () => {
  test('TC-SMK-03-01: Happy Path — Render active list entries with correct descriptions and delete buttons', () => {
    render(<ExpenseList expenses={testData.unsortedExpenses as Expense[]} />);

    // Renders the cards title
    expect(screen.getByText('Recent Entries')).toBeInTheDocument();

    // Renders expense values
    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('$42.15')).toBeInTheDocument();
    expect(screen.getByText('Travel')).toBeInTheDocument();
    expect(screen.getByText('$150.00')).toBeInTheDocument();

    // Renders delete trigger buttons
    const deleteButtons = screen.getAllByRole('button', { name: /delete/i });
    expect(deleteButtons).toHaveLength(3);
  });
});
