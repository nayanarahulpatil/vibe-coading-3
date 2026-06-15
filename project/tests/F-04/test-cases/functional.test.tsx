import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import MonthlySummary from '../../../frontend/src/features/expenses/components/MonthlySummary';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

describe('F-04 Functional Validation Tests', () => {
  beforeEach(() => {
    const mockDate = new Date('2026-06-15');
    jest.useFakeTimers().setSystemTime(mockDate);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('TC-FUN-04-01: Summary table headers render properly', () => {
    render(<MonthlySummary expenses={testData.monthlyAggregationData as Expense[]} />);
    expect(screen.getByText('Category')).toBeInTheDocument();
    expect(screen.getByText('Total Amount')).toBeInTheDocument();
  });

  test('TC-FUN-04-02: Consolidates totals by category correctly', () => {
    render(<MonthlySummary expenses={testData.monthlyAggregationData as Expense[]} />);
    
    // Consolidate Food ($50 + $30 = $80)
    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('$80.00')).toBeInTheDocument();

    // Consolidate Travel ($120.50)
    expect(screen.getByText('Travel')).toBeInTheDocument();
    expect(screen.getByText('$120.50')).toBeInTheDocument();
  });

  test('TC-FUN-04-03: Displays correct grand total summing all categories', () => {
    render(<MonthlySummary expenses={testData.monthlyAggregationData as Expense[]} />);
    expect(screen.getByText('Grand Total')).toBeInTheDocument();
    expect(screen.getByText('$200.50')).toBeInTheDocument();
  });

  test('TC-FUN-04-04: Month selector contains all distinct months with data', () => {
    render(<MonthlySummary expenses={testData.monthlyAggregationData as Expense[]} />);
    const selector = screen.getByRole('combobox');
    
    // Unique months are June 2026 and May 2026
    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(2);
    expect(options[0]).toHaveValue('2026-06');
    expect(options[1]).toHaveValue('2026-05');
  });
});
