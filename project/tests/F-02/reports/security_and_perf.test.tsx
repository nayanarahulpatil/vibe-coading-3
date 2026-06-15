import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ExpenseForm from '../../../frontend/src/features/expenses/components/ExpenseForm';
import { addExpense } from '../../../frontend/src/features/expenses/services/storage';
import testData from '../test-data/test_data.json';

jest.mock('../../../frontend/src/features/expenses/services/storage', () => ({
  addExpense: jest.fn(),
}));

describe('F-02 Security & Performance Checks', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('TC-SEC-02-01: HTML markup and script tags inside category string are sanitised (XSS mitigation)', async () => {
    render(<ExpenseForm />);
    const amountInput = screen.getByLabelText(/amount/i);
    const categorySelect = screen.getByLabelText(/category/i);
    const submitBtn = screen.getByRole('button', { name: /add expense/i });

    fireEvent.change(amountInput, { target: { value: '10' } });
    
    // Inject mock value containing HTML elements in select option
    fireEvent.change(categorySelect, { target: { value: testData.securityInputs.xssCategory } });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      // Script brackets should be sanitised/escaped
      expect(addExpense).toHaveBeenCalledWith(expect.objectContaining({
        category: '&lt;script&gt;alert(&#x27;XSS&#x27;)&lt;&#x2F;script&gt;'
      }));
    });
  });
});
