import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExportButton from '../../../frontend/src/features/expenses/components/ExportButton';
import { exportCSV, STORAGE_KEY } from '../../../frontend/src/features/expenses/services/storage';
import { setupTestEnvironment } from '../../shared/mocks/storage_mock';

describe('F-06 Regression Tests', () => {
  let localStorageMock: any;
  let clickSpy: jest.Mock;
  let setAttributeSpy: jest.Mock;

  beforeEach(() => {
    const env = setupTestEnvironment();
    localStorageMock = env.localStorageMock;

    // Mock Date to return a static timestamp (2026-06-14)
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-06-14T12:00:00Z').getTime());

    // Mock URL object methods
    global.URL.createObjectURL = jest.fn().mockReturnValue('blob:http://localhost/mock-uuid');
    global.URL.revokeObjectURL = jest.fn();

    // Mock anchor element attributes
    clickSpy = jest.fn();
    setAttributeSpy = jest.fn();
    
    jest.spyOn(document, 'createElement').mockImplementation((tagName: string) => {
      const element = document.createElement.bind(document)(tagName);
      if (tagName === 'a') {
        element.click = clickSpy;
        element.setAttribute = setAttributeSpy;
      }
      return element;
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  test('TC-REG-06-01: Auto-dismisses error toast after 4000ms', async () => {
    // Force exportCSV to fail to trigger error toast
    jest.spyOn(require('../../../frontend/src/features/expenses/services/storage'), 'exportCSV').mockImplementation(() => {
      throw new Error('No expenses to export.');
    });

    render(<ExportButton />);
    const btn = screen.getByRole('button', { name: /export csv/i });
    fireEvent.click(btn);

    const toast = await screen.findByText('No expenses to export.');
    expect(toast).toBeInTheDocument();

    // Advance time by 4000ms
    jest.advanceTimersByTime(4000);

    // Toast should be removed
    await waitFor(() => {
      expect(screen.queryByText('No expenses to export.')).toBeNull();
    });
  });

  test('TC-REG-06-02: Generates correct filename with system date suffix YYYY-MM-DD', () => {
    // Add dummy expense to storage to pass the empty check
    const mockExpense = [{ id: '1', amount: 10.0, category: 'Food', date: '2026-06-14' }];
    localStorageMock.setItem(STORAGE_KEY, JSON.stringify(mockExpense));

    exportCSV();

    // Verify filename pattern
    expect(setAttributeSpy).toHaveBeenCalledWith('download', 'expensesnap_export_2026-06-14.csv');
    expect(clickSpy).toHaveBeenCalledTimes(1);
  });
});
