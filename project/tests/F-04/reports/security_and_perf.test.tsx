import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MonthlySummary from '../../../frontend/src/features/expenses/components/MonthlySummary';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

describe('F-04 Security & Performance Checks', () => {
  beforeEach(() => {
    const mockDate = new Date('2026-06-15');
    jest.useFakeTimers().setSystemTime(mockDate);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('TC-SEC-04-01: Table cells use safe text encoding for category labels (XSS mitigation)', () => {
    render(<MonthlySummary expenses={testData.xssExpenses as Expense[]} />);

    // Verify strong tag is printed as raw string, not rendered bold
    const cell = screen.getByText('<strong>Food</strong>');
    expect(cell).toBeInTheDocument();
  });
});
