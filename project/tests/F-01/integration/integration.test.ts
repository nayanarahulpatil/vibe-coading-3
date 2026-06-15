import { setupTestEnvironment } from '../../shared/mocks/storage_mock';
import { addExpense, deleteExpense, getExpenses } from '../../../frontend/src/features/expenses/services/storage';

const { localStorageMock, dispatchEventSpy } = setupTestEnvironment();

describe('F-01 Integration Tests', () => {
  beforeEach(() => {
    localStorageMock.clear();
    dispatchEventSpy.mockClear();
  });

  test('TC-INT-01: addExpense writes to localStorage and triggers window state change event', () => {
    const entry = {
      amount: 45.5,
      category: 'Utilities',
      date: '2026-06-14',
    };

    const added = addExpense(entry);
    
    // Assert localStorage was updated
    const stored = JSON.parse(localStorage.getItem('expensesnap_expenses') || '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].id).toBe(added.id);

    // Assert CustomEvent was dispatched
    expect(dispatchEventSpy).toHaveBeenCalledTimes(1);
    const mockEvent = dispatchEventSpy.mock.calls[0][0];
    expect(mockEvent.type).toBe('expensesnap_state_changed');
  });

  test('TC-INT-02: deleteExpense updates localStorage and triggers window state change event', () => {
    const entry1 = addExpense({ amount: 10, category: 'Food', date: '2026-06-14' });
    const entry2 = addExpense({ amount: 20, category: 'Travel', date: '2026-06-14' });
    
    dispatchEventSpy.mockClear();

    deleteExpense(entry1.id);

    // Assert element is filtered out in storage
    const stored = getExpenses();
    expect(stored).toHaveLength(1);
    expect(stored[0].id).toBe(entry2.id);

    // Assert event was fired on deletion
    expect(dispatchEventSpy).toHaveBeenCalledTimes(1);
    const mockEvent = dispatchEventSpy.mock.calls[0][0];
    expect(mockEvent.type).toBe('expensesnap_state_changed');
  });
});
