import { setupTestEnvironment } from '../../shared/mocks/storage_mock';
import { validateExpense, addExpense, getExpenses } from '../../../frontend/src/features/expenses/services/storage';
import { Expense } from '../../../frontend/src/features/expenses/types';
import testData from '../test-data/test_data.json';

const { localStorageMock } = setupTestEnvironment();

describe('F-01 Functional Validation Tests', () => {
  beforeEach(() => {
    localStorageMock.clear();
    jest.restoreAllMocks();
  });

  test('TC-FUN-01: validateExpense accepts valid expense profiles', () => {
    const validExpense = testData.validExpenses[0] as Expense;
    expect(() => validateExpense(validExpense)).not.toThrow();
  });

  test('TC-FUN-02: validateExpense throws error on zero or negative amount', () => {
    const zeroAmount = testData.invalidExpenses.zeroAmount as Expense;
    expect(() => validateExpense(zeroAmount)).toThrow('Enter a valid positive amount.');

    const negativeAmount = testData.invalidExpenses.negativeAmount as Expense;
    expect(() => validateExpense(negativeAmount)).toThrow('Enter a valid positive amount.');
  });

  test('TC-FUN-03: validateExpense throws error on empty category', () => {
    const emptyCategory = testData.invalidExpenses.emptyCategory as Expense;
    expect(() => validateExpense(emptyCategory)).toThrow('Please select a category.');
  });

  test('TC-FUN-04: validateExpense throws error on malformed date string', () => {
    const invalidDateFormat = testData.invalidExpenses.invalidDateFormat as Expense;
    expect(() => validateExpense(invalidDateFormat)).toThrow('Enter a valid date.');

    const invalidDateValue = testData.invalidExpenses.invalidDateValue as Expense;
    expect(() => validateExpense(invalidDateValue)).toThrow('Enter a valid date.');
  });

  test('TC-FUN-05: validateExpense throws error on missing or empty ID', () => {
    const missingId: Expense = {
      id: '',
      amount: 100,
      category: 'Food',
      date: '2026-06-14',
    };
    expect(() => validateExpense(missingId)).toThrow('Invalid or missing expense ID.');
  });

  test('TC-FUN-06: getExpenses parses list correctly from clean storage state', () => {
    localStorage.setItem('expensesnap_expenses', JSON.stringify(testData.validExpenses));
    const list = getExpenses();
    expect(list).toHaveLength(2);
    expect(list[0].amount).toBe(150.00);
    expect(list[1].category).toBe('Food');
  });
});
