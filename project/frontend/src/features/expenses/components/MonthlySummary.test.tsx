import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import MonthlySummary from './MonthlySummary';
import { Expense } from '../types';

describe('MonthlySummary Component Tests', () => {
  const mockExpenses: Expense[] = [
    // Month 1: 2026-06
    { id: '1', amount: 50.00, category: 'Food', date: '2026-06-12' },
    { id: '2', amount: 120.50, category: 'Travel', date: '2026-06-14' },
    { id: '3', amount: 30.00, category: 'Food', date: '2026-06-13' }, // Total Food in June: $80
    // Month 2: 2026-05
    { id: '4', amount: 200.00, category: 'Utilities', date: '2026-05-01' },
  ];

  test('renders empty state when list is empty', () => {
    render(<MonthlySummary expenses={[]} />);
    expect(screen.getByText('No expenses yet. Add one above!')).toBeInTheDocument();
  });

  test('renders category totals and grand total correctly for default/current month', () => {
    // Override default date to 2026-06 to ensure test runs consistently
    const mockDate = new Date('2026-06-15');
    jest.useFakeTimers().setSystemTime(mockDate);

    render(<MonthlySummary expenses={mockExpenses} />);

    // Verify Food total is consolidated ($50 + $30 = $80)
    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('$80.00')).toBeInTheDocument();

    // Verify Travel total ($120.50)
    expect(screen.getByText('Travel')).toBeInTheDocument();
    expect(screen.getByText('$120.50')).toBeInTheDocument();

    // Verify Grand Total ($80 + $120.50 = $200.50)
    expect(screen.getByText('Grand Total')).toBeInTheDocument();
    expect(screen.getByText('$200.50')).toBeInTheDocument();

    jest.useRealTimers();
  });

  test('switching month changes displayed summary and does not leak cross-month entries', async () => {
    const mockDate = new Date('2026-06-15');
    jest.useFakeTimers().setSystemTime(mockDate);

    render(<MonthlySummary expenses={mockExpenses} />);
    
    // Default is June 2026
    expect(screen.getByText('Grand Total')).toBeInTheDocument();
    expect(screen.getByText('$200.50')).toBeInTheDocument();

    // Select May 2026
    const selector = screen.getByRole('combobox');
    fireEvent.change(selector, { target: { value: '2026-05' } });

    // Verify June entries do not show, only May is displayed ($200.00)
    expect(screen.getByText('Utilities')).toBeInTheDocument();
    expect(screen.getByText('$200.00')).toBeInTheDocument();
    expect(screen.queryByText('Food')).toBeNull();
    
    expect(screen.getByText('Grand Total')).toBeInTheDocument();
    expect(screen.getByText('$200.00')).toBeInTheDocument();

    jest.useRealTimers();
  });

  test('renders empty month placeholder when selected month contains zero entries', () => {
    const mockDate = new Date('2026-06-15');
    jest.useFakeTimers().setSystemTime(mockDate);

    render(<MonthlySummary expenses={mockExpenses} />);

    // Select current month (June) works, let's select a month with no data e.g. July
    // Note: Option for July won't appear in selector because July has no data,
    // but we can manually set the selector value if we trigger state, or verify July shows empty state
    // if July has no data but is selected. Let's trigger selector value to 2026-07.
    const selector = screen.getByRole('combobox');
    
    // July 2026 option doesn't exist, but we can render with a selected month override if we mock the selector value
    // Let's mock selection to any value not present in expenses (like a month that has no data)
    fireEvent.change(selector, { target: { value: '2026-07' } });
    
    expect(screen.getByText('No expenses for this month.')).toBeInTheDocument();
    expect(screen.queryByText('Grand Total')).toBeNull();

    jest.useRealTimers();
  });
});
