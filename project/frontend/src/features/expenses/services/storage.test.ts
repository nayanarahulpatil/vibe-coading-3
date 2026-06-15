import {
  getExpenses,
  addExpense,
  deleteExpense,
  saveExpenses,
  validateExpense,
  STORAGE_KEY,
  STATE_CHANGE_EVENT,
} from './storage';
import { Expense } from '../types';

// Mock localStorage
class LocalStorageMock {
  private store: Record<string, string> = {};

  clear() {
    this.store = {};
  }

  getItem(key: string): string | null {
    return this.store[key] || null;
  }

  setItem(key: string, value: string): void {
    this.store[key] = String(value);
  }

  removeItem(key: string): void {
    delete this.store[key];
  }
}

// Set up globals for test environment
const mockLocalStorage = new LocalStorageMock();
Object.defineProperty(global, 'localStorage', {
  value: mockLocalStorage,
  writable: true,
});

const mockDispatchEvent = jest.fn();
Object.defineProperty(global, 'window', {
  value: {
    dispatchEvent: mockDispatchEvent,
  },
  writable: true,
});

// Mock CustomEvent
(global as any).CustomEvent = class {
  type: string;
  constructor(type: string) {
    this.type = type;
  }
};

describe('F-01 Data Persistence Layer Tests', () => {
  beforeEach(() => {
    mockLocalStorage.clear();
    mockDispatchEvent.mockClear();
    jest.restoreAllMocks();
  });

  test('addExpense() saves entry and getExpenses() retrieves it', () => {
    const entry: Omit<Expense, 'id'> = {
      amount: 120.5,
      category: 'Food',
      date: '2026-06-14',
    };

    const saved = addExpense(entry);

    expect(saved.id).toBeDefined();
    expect(saved.amount).toBe(120.5);
    expect(saved.category).toBe('Food');
    expect(saved.date).toBe('2026-06-14');

    const all = getExpenses();
    expect(all.length).toBe(1);
    expect(all[0]).toEqual(saved);
    expect(mockDispatchEvent).toHaveBeenCalledTimes(1);
  });

  test('deleteExpense() removes correct entry and triggers state change', () => {
    const e1 = addExpense({ amount: 10, category: 'Utilities', date: '2026-06-01' });
    const e2 = addExpense({ amount: 20, category: 'Travel', date: '2026-06-02' });

    expect(getExpenses().length).toBe(2);

    deleteExpense(e1.id);

    const remaining = getExpenses();
    expect(remaining.length).toBe(1);
    expect(remaining[0].id).toBe(e2.id);
    expect(mockDispatchEvent).toHaveBeenCalledTimes(3); // 2 adds + 1 delete
  });

  test('validateExpense() rejects invalid amounts', () => {
    const base: Expense = { id: 'uuid-1', amount: 0, category: 'Food', date: '2026-06-14' };

    expect(() => validateExpense({ ...base, amount: 0 })).toThrow('Enter a valid positive amount.');
    expect(() => validateExpense({ ...base, amount: -10 })).toThrow('Enter a valid positive amount.');
    expect(() => validateExpense({ ...base, amount: NaN })).toThrow('Enter a valid positive amount.');
    expect(() => validateExpense({ ...base, amount: null as any })).toThrow('Amount is required.');
  });

  test('validateExpense() rejects invalid categories', () => {
    const base: Expense = { id: 'uuid-1', amount: 100, category: '', date: '2026-06-14' };

    expect(() => validateExpense(base)).toThrow('Please select a category.');
    expect(() => validateExpense({ ...base, category: '   ' })).toThrow('Please select a category.');
  });

  test('validateExpense() rejects invalid dates', () => {
    const base: Expense = { id: 'uuid-1', amount: 100, category: 'Food', date: '' };

    expect(() => validateExpense(base)).toThrow('Enter a valid date.');
    expect(() => validateExpense({ ...base, date: '2026/06/14' })).toThrow('Enter a valid date.');
    expect(() => validateExpense({ ...base, date: 'not-a-date' })).toThrow('Enter a valid date.');
    expect(() => validateExpense({ ...base, date: '2026-13-45' })).toThrow('Enter a valid date.');
  });

  test('getExpenses() recovers from corrupt data', () => {
    mockLocalStorage.setItem(STORAGE_KEY, '{invalid-json');
    const expenses = getExpenses();
    expect(expenses).toEqual([]);
    expect(mockLocalStorage.getItem(STORAGE_KEY)).toBe('[]');
  });

  test('saveExpenses() throws storage unavailable error on failure', () => {
    jest.spyOn(mockLocalStorage, 'setItem').mockImplementation(() => {
      throw new Error('Quota exceeded');
    });

    const expenses: Expense[] = [{ id: 'uuid-1', amount: 50, category: 'Health', date: '2026-06-14' }];
    expect(() => saveExpenses(expenses)).toThrow('Storage unavailable. Please clear some data.');
  });

  test('generateUUID() creates distinct identifiers with 0 collisions', () => {
    const ids = new Set<string>();
    for (let i = 0; i < 100; i++) {
      const e = addExpense({ amount: 1, category: 'Test', date: '2026-06-14' });
      ids.add(e.id);
    }
    expect(ids.size).toBe(100);
  });
});
