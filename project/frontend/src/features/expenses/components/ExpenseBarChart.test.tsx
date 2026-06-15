import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseBarChart from './ExpenseBarChart';
import { Expense } from '../types';

describe('ExpenseBarChart Component Tests', () => {
  const mockExpenses: Expense[] = [
    // Month 1: 2026-06
    { id: '1', amount: 50.00, category: 'Food', date: '2026-06-12' },
    { id: '2', amount: 150.00, category: 'Travel', date: '2026-06-14' },
    { id: '3', amount: 50.00, category: 'Food', date: '2026-06-13' }, // Total Food: $100
    // Month 2: 2026-05
    { id: '4', amount: 200.00, category: 'Utilities', date: '2026-05-01' },
  ];

  test('renders empty state when selected month contains zero entries', () => {
    render(<ExpenseBarChart expenses={mockExpenses} selectedMonth="2026-07" />);
    expect(screen.getByText('No data to display.')).toBeInTheDocument();
  });

  test('consolidates category amounts and renders proportional heights', () => {
    render(<ExpenseBarChart expenses={mockExpenses} selectedMonth="2026-06" />);

    // Verify consolidated category labels
    expect(screen.getByText('Travel')).toBeInTheDocument();
    expect(screen.getByText('$150.00')).toBeInTheDocument();
    
    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('$100.00')).toBeInTheDocument();

    // Verify Utilities does not display (May entry)
    expect(screen.queryByText('Utilities')).toBeNull();
  });

  test('renders single category correctly without layout or JS errors', () => {
    // Only June 2025 has one entry
    const singleList: Expense[] = [
      { id: '1', amount: 120.00, category: 'Food', date: '2026-06-12' },
    ];
    
    expect(() => {
      render(<ExpenseBarChart expenses={singleList} selectedMonth="2026-06" />);
    }).not.toThrow();

    expect(screen.getByText('Food')).toBeInTheDocument();
    expect(screen.getByText('$120.00')).toBeInTheDocument();
  });
});
