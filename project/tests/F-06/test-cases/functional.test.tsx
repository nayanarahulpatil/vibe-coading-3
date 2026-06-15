import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExportButton from '../../../frontend/src/features/expenses/components/ExportButton';
import { exportCSV, getExpenses, saveExpenses } from '../../../frontend/src/features/expenses/services/storage';
import { setupTestEnvironment } from '../../shared/mocks/storage_mock';
import testData from '../test-data/test_data.json';

// Mock the storage service exportCSV function for the ExportButton unit/functional behavior
// but also test exportCSV directly.
jest.mock('../../../frontend/src/features/expenses/services/storage', () => {
  const original = jest.requireActual('../../../frontend/src/features/expenses/services/storage');
  return {
    ...original,
    exportCSV: jest.fn(),
  };
});

describe('F-06 Functional Tests - UI Export Button', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('TC-FUN-06-01: Renders Export CSV button correctly on the dashboard', () => {
    render(<ExportButton />);
    const btn = screen.getByRole('button', { name: /export csv/i });
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveAttribute('id', 'btn-export-csv');
  });

  test('TC-FUN-06-02: Empty list export click displays alert toast', async () => {
    (exportCSV as jest.Mock).mockImplementation(() => {
      throw new Error('No expenses to export.');
    });

    render(<ExportButton />);
    const btn = screen.getByRole('button', { name: /export csv/i });
    fireEvent.click(btn);

    const toast = await screen.findByText('No expenses to export.');
    expect(toast).toBeInTheDocument();
    expect(toast.parentElement).toHaveAttribute('id', 'export-alert');
  });

  test('TC-FUN-06-03: Click triggers exportCSV service and shows loading state', async () => {
    (exportCSV as jest.Mock).mockImplementation(() => {});

    render(<ExportButton />);
    const btn = screen.getByRole('button', { name: /export csv/i });
    fireEvent.click(btn);

    expect(btn).toHaveTextContent('Exporting...');
    expect(btn).toBeDisabled();

    await waitFor(() => {
      expect(exportCSV).toHaveBeenCalledTimes(1);
    });

    await waitFor(() => {
      expect(btn).toHaveTextContent('Export CSV');
      expect(btn).not.toBeDisabled();
    });
  });
});
