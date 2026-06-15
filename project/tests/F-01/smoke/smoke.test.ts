import { setupTestEnvironment } from '../../shared/mocks/storage_mock';
import { addExpense, getExpenses, deleteExpense } from '../../../frontend/src/features/expenses/services/storage';

setupTestEnvironment();

describe('F-01 Smoke Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('TC-SMK-01: Critical Path — CRUD Cycle (Add -> Get -> Delete)', () => {
    // 1. App starts with empty state
    expect(getExpenses()).toEqual([]);

    // 2. Add an expense
    const entry = addExpense({
      amount: 99.99,
      category: 'Entertainment',
      date: '2026-06-14',
    });
    expect(entry.id).toBeDefined();

    // 3. Retrieve and confirm presence
    const list = getExpenses();
    expect(list).toHaveLength(1);
    expect(list[0]).toEqual(entry);

    // 4. Delete the expense
    deleteExpense(entry.id);
    expect(getExpenses()).toEqual([]);
  });
});
