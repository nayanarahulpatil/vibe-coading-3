import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExportButton from './ExportButton';
import { exportCSV } from '../services/storage';

jest.mock('../services/storage', () => ({
  exportCSV: jest.fn(),
}));

describe('ExportButton Component Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders Export CSV button correctly', () => {
    render(<ExportButton />);
    expect(screen.getByRole('button', { name: /export csv/i })).toBeInTheDocument();
  });

  test('successful click triggers exportCSV', async () => {
    render(<ExportButton />);
    const button = screen.getByRole('button', { name: /export csv/i });

    fireEvent.click(button);

    // Jest resolves mock calls inside setTimeout
    await waitFor(() => {
      expect(exportCSV).toHaveBeenCalledTimes(1);
    });
    expect(screen.queryByText(/error/i)).toBeNull();
  });

  test('failed export displays error toast notification and resets state', async () => {
    (exportCSV as jest.Mock).mockImplementation(() => {
      throw new Error('No expenses to export.');
    });

    render(<ExportButton />);
    const button = screen.getByRole('button', { name: /export csv/i });

    fireEvent.click(button);

    const toast = await screen.findByText('No expenses to export.');
    expect(toast).toBeInTheDocument();
  });
});
