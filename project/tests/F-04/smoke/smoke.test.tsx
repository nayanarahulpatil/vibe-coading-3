import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MonthlySummary from '../../../frontend/src/features/expenses/components/MonthlySummary';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

describe('F-04 Smoke Tests', () => {
  beforeEach(() => {
    const mockDate = new Date('2026-06-15');
    jest.useFakeTimers().setSystemTime(mockDate);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('TC-SMK-04-01: Happy Path — Aggregations display and Month Selector rendering', () => {
    render(<MonthlySummary expenses={testData.monthlyAggregationData as Expense[]} />);

    expect(screen.getByText('Monthly Summary')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('Grand Total')).toBeInTheDocument();
  });
});
