import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseBarChart from '../../../frontend/src/features/expenses/components/ExpenseBarChart';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

describe('F-05 Smoke Tests', () => {
  test('TC-SMK-05-01: Happy Path — Chart renders container title and category columns', () => {
    render(<ExpenseBarChart expenses={testData.multiCategoryExpenses as Expense[]} selectedMonth="2026-06" />);

    expect(screen.getByText('Monthly Analysis')).toBeInTheDocument();
    expect(screen.getByText('Travel')).toBeInTheDocument();
    expect(screen.getByText('Food')).toBeInTheDocument();
  });
});
