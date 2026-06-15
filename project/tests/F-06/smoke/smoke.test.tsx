import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExportButton from '../../../frontend/src/features/expenses/components/ExportButton';
import { exportCSV } from '../../../frontend/src/features/expenses/services/storage';

// Mock storage
jest.mock('../../../frontend/src/features/expenses/services/storage', () => ({
  exportCSV: jest.fn(),
}));

describe('F-06 Smoke Tests', () => {
  test('TC-SMK-06-01: Export CSV button renders and is interactable', () => {
    render(<ExportButton />);

    const btn = screen.getByRole('button', { name: /export csv/i });
    expect(btn).toBeInTheDocument();
    expect(btn).toBeEnabled();

    // Verify it is interactive
    fireEvent.click(btn);
    expect(exportCSV).toHaveBeenCalled();
  });
});
