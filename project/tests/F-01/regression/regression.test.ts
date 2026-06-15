import { setupTestEnvironment } from '../../shared/mocks/storage_mock';
import { getExpenses, saveExpenses } from '../../../frontend/src/features/expenses/services/storage';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

const { localStorageMock } = setupTestEnvironment();

describe('F-01 Regression Tests', () => {
  beforeEach(() => {
    localStorageMock.clear();
    jest.restoreAllMocks();
  });

  test('TC-REG-01: Correctly recovers from JSON parse failures on read', () => {
    // Write malformed string directly to simulate corruption
    localStorage.setItem('expensesnap_expenses', testData.malformedJson);

    // Read should catch error, warn, reset to `[]`, and return empty array
    const list = getExpenses();
    expect(list).toEqual([]);
    
    // Check that it wrote `[]` back to recover storage
    expect(localStorage.getItem('expensesnap_expenses')).toBe('[]');
  });

  test('TC-REG-02: validateExpense validation is run on saveExpenses for all array elements', () => {
    const invalidList: Expense[] = [
      { id: 'uuid-1', amount: 100, category: 'Food', date: '2026-06-14' },
      { id: 'uuid-2', amount: -5, category: 'Travel', date: '2026-06-14' }, // invalid amount
    ];

    expect(() => saveExpenses(invalidList)).toThrow('Enter a valid positive amount.');
  });

  test('TC-REG-03: Handles storage quota full errors gracefully', () => {
    jest.spyOn(localStorageMock, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });

    const list: Expense[] = [
      { id: 'uuid-1', amount: 50.00, category: 'Food', date: '2026-06-14' },
    ];

    expect(() => saveExpenses(list)).toThrow('Storage unavailable. Please clear some data.');
  });
});
