import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseBarChart from '../../../frontend/src/features/expenses/components/ExpenseBarChart';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

describe('F-05 Security & Performance Checks', () => {
  test('TC-SEC-05-01: Renders category label using safe text node encoding (XSS mitigation)', () => {
    render(<ExpenseBarChart expenses={testData.xssExpenses as Expense[]} selectedMonth="2026-06" />);

    // Verify script tags are printed as text in columns axis labels, not interpreted
    const label = screen.getByText('<script>alert(1)</script>');
    expect(label).toBeInTheDocument();
  });
});
