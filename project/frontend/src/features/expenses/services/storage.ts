import { Expense } from '../types';

export const STORAGE_KEY = 'expensesnap_expenses';
export const STATE_CHANGE_EVENT = 'expensesnap_state_changed';

/**
 * Validates an expense object against the schema and validation rules.
 * Throws an error with a specific message if invalid.
 */
export function validateExpense(expense: Expense): void {
  if (!expense.id || typeof expense.id !== 'string' || expense.id.trim() === '') {
    throw new Error('Invalid or missing expense ID.');
  }
  
  if (expense.amount === undefined || expense.amount === null) {
    throw new Error('Amount is required.');
  }
  
  if (typeof expense.amount !== 'number' || isNaN(expense.amount) || expense.amount <= 0) {
    throw new Error('Enter a valid positive amount.');
  }
  
  if (!expense.category || typeof expense.category !== 'string' || expense.category.trim() === '') {
    throw new Error('Please select a category.');
  }
  
  if (!expense.date || typeof expense.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(expense.date)) {
    throw new Error('Enter a valid date.');
  }
  
  const parsedDate = Date.parse(expense.date);
  if (isNaN(parsedDate)) {
    throw new Error('Enter a valid date.');
  }
}

/**
 * Generates a standard UUID v4 string.
 */
export function generateUUID(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Triggers a state change CustomEvent on the window object.
 */
function notifyStateChange(): void {
  if (typeof window !== 'undefined') {
    const event = new CustomEvent(STATE_CHANGE_EVENT);
    window.dispatchEvent(event);
  }
}

/**
 * Reads and parses all expense entries from localStorage.
 * Resets to an empty array and warns in development if JSON parsing fails.
 */
export function getExpenses(): Expense[] {
  if (typeof localStorage === 'undefined') {
    return [];
  }
  
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    return [];
  }
  
  try {
    const parsed = JSON.parse(data);
    if (!Array.isArray(parsed)) {
      throw new Error('Stored data is not an array.');
    }
    return parsed;
  } catch (error) {
    if (typeof process !== 'undefined' && process.env && process.env.NODE_ENV !== 'production') {
      console.warn('Failed to parse expenses from localStorage, resetting to empty array:', error);
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    } catch {
      // Ignore write errors during recovery
    }
    return [];
  }
}

/**
 * Serialises and writes the expense array to localStorage.
 * Validates each entry and handles storage full/unavailable errors.
 */
export function saveExpenses(expenses: Expense[]): void {
  for (const expense of expenses) {
    validateExpense(expense);
  }
  
  if (typeof localStorage === 'undefined') {
    throw new Error('Storage unavailable. Please clear some data.');
  }
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  } catch (error) {
    throw new Error('Storage unavailable. Please clear some data.');
  }
}

/**
 * Generates a UUID, appends a new expense, saves it, and triggers a notify state change event.
 */
export function addExpense(entry: Omit<Expense, 'id'>): Expense {
  const newExpense: Expense = {
    ...entry,
    id: generateUUID(),
  };
  
  validateExpense(newExpense);
  
  const expenses = getExpenses();
  expenses.push(newExpense);
  saveExpenses(expenses);
  notifyStateChange();
  
  return newExpense;
}

/**
 * Filters out an expense entry by ID, saves the result, and triggers a notify state change event.
 */
export function deleteExpense(id: string): void {
  const expenses = getExpenses();
  const updated = expenses.filter((e) => e.id !== id);
  saveExpenses(updated);
  notifyStateChange();
}

/**
 * Serialises all stored entries to CSV format and triggers browser file download.
 * Implements RFC 4180 CSV escaping for category text.
 */
export function exportCSV(): void {
  const expenses = getExpenses();
  if (expenses.length === 0) {
    throw new Error('No expenses to export.');
  }

  // Header row
  const headers = ['date', 'category', 'amount'];

  // Data rows
  const rows = expenses.map((e) => {
    let category = e.category;
    // RFC 4180 Escaping: double quotes inside category are doubled, and the whole string is wrapped in quotes if it has comma or quote
    if (category.includes(',') || category.includes('"')) {
      category = `"${category.replace(/"/g, '""')}"`;
    }
    return `${e.date},${category},${e.amount.toFixed(2)}`;
  });

  const csvContent = [headers.join(','), ...rows].join('\n');

  // Trigger file download using Browser Blob and Link elements
  if (typeof document !== 'undefined') {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    // YYYY-MM-DD filename suffix
    const today = new Date().toISOString().substring(0, 10);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `expensesnap_export_${today}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Free memory allocation
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 100);
  }
}

