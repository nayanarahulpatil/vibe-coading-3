import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MonthlySummary from '../../../frontend/src/features/expenses/components/MonthlySummary';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

describe('F-04 Integration Tests', () => {
  beforeEach(() => {
    const mockDate = new Date('2026-06-15');
    jest.useFakeTimers().setSystemTime(mockDate);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('TC-INT-04-01: Summary automatically recalculates totals when expenses list prop updates (reactive state propagation)', () => {
    const initialList = [testData.monthlyAggregationData[0]] as Expense[]; // $50 Food
    const { rerender } = render(<MonthlySummary expenses={initialList} />);

    expect(screen.getByText('$50.00')).toBeInTheDocument();
    expect(screen.getByText('Grand Total')).toBeInTheDocument();
    expect(screen.getByText('$50.00')).toBeInTheDocument();

    // Rerender with added expense (add $30 Food)
    const updatedList = [testData.monthlyAggregationData[0], testData.monthlyAggregationData[2]] as Expense[];
    rerender(<MonthlySummary expenses={updatedList} />);

    expect(screen.getByText('$80.00')).toBeInTheDocument();
    expect(screen.getByText('$80.00')).toBeInTheDocument();
  });
});
