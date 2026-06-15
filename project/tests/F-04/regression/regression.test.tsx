import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import MonthlySummary from '../../../frontend/src/features/expenses/components/MonthlySummary';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

describe('F-04 Regression Tests', () => {
  beforeEach(() => {
    const mockDate = new Date('2026-06-15');
    jest.useFakeTimers().setSystemTime(mockDate);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('TC-REG-04-01: Aggregates floating point numbers precisely without rounding artifacts', () => {
    render(<MonthlySummary expenses={testData.floatingPointExpenses as Expense[]} />);
    
    // 0.1 + 0.2 = 0.30
    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('$0.30')).toBeInTheDocument();
    expect(screen.getByText('$0.30')).toBeInTheDocument();
  });

  test('TC-REG-04-02: Switching to an empty month shows empty month state warning', () => {
    render(<MonthlySummary expenses={testData.monthlyAggregationData as Expense[]} />);
    const selector = screen.getByRole('combobox');

    // Create and add options that has no data (e.g. July) to simulate selection
    // July is not in list but we can add option manually or trigger change event
    fireEvent.change(selector, { target: { value: '2026-07' } });

    expect(screen.getByText('No expenses for this month.')).toBeInTheDocument();
  });
});
