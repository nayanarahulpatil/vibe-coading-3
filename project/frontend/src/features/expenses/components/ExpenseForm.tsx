import React, { useState, useEffect } from 'react';
import { addExpense } from '../services/storage';

interface FormState {
  amount: string;
  category: string;
  date: string;
}

interface FormErrors {
  amount?: string;
  category?: string;
  date?: string;
}

const CATEGORY_OPTIONS = ['Food', 'Travel', 'Utilities', 'Entertainment', 'Health', 'Other'];

export const ExpenseForm: React.FC = () => {
  // Get today's date in YYYY-MM-DD format
  const getTodayString = (): string => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const [form, setForm] = useState<FormState>({
    amount: '',
    category: '',
    date: getTodayString(),
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Auto-dismiss notification toast
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when editing field
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    // 1. Amount Validation
    const trimmedAmount = form.amount.trim();
    if (!trimmedAmount) {
      newErrors.amount = 'Amount is required.';
    } else {
      const parsedAmount = Number(trimmedAmount);
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
        newErrors.amount = 'Enter a valid positive amount.';
      }
    }

    // 2. Category Validation
    if (!form.category) {
      newErrors.category = 'Please select a category.';
    }

    // 3. Date Validation
    if (form.date) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date)) {
        newErrors.date = 'Enter a valid date.';
      } else {
        const parsedDate = Date.parse(form.date);
        if (isNaN(parsedDate)) {
          newErrors.date = 'Enter a valid date.';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Sanitise user text inputs to mitigate XSS injections.
   */
  const sanitiseInput = (input: string): string => {
    return input
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Amount precision adjustment (truncate/round to 2 decimals)
      const rawAmount = parseFloat(form.amount.trim());
      const roundedAmount = Math.round(rawAmount * 100) / 100;

      // Default date to today if user somehow cleared it
      const finalDate = form.date.trim() || getTodayString();
      const sanitisedCategory = sanitiseInput(form.category);

      // Call Feature F-01 persistence logic
      addExpense({
        amount: roundedAmount,
        category: sanitisedCategory,
        date: finalDate,
      });

      // Clear/Reset fields on success
      setForm({
        amount: '',
        category: '',
        date: getTodayString(),
      });
      setErrors({});

      setNotification({
        message: 'Expense added successfully!',
        type: 'success',
      });
    } catch (err: any) {
      // Capture localStorage availability quota failures
      setNotification({
        message: err.message || 'Storage unavailable. Please clear some data.',
        type: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-card" id="add-expense-container">
      <h2 className="card-title">Add Expense</h2>
      <form onSubmit={handleSubmit} noValidate>
        {/* Amount Input */}
        <div className="form-group">
          <label htmlFor="amount" className="form-label">
            Amount ($)
          </label>
          <input
            type="number"
            id="amount"
            name="amount"
            className={`form-input ${errors.amount ? 'input-error' : ''}`}
            placeholder="0.00"
            step="0.01"
            min="0"
            value={form.amount}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.amount && <span className="error-msg" id="amount-error">{errors.amount}</span>}
        </div>

        {/* Category Dropdown */}
        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Category
          </label>
          <select
            id="category"
            name="category"
            className={`form-select ${errors.category ? 'input-error' : ''}`}
            value={form.category}
            onChange={handleChange}
            disabled={isSubmitting}
          >
            <option value="">Select category</option>
            {CATEGORY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.category && <span className="error-msg" id="category-error">{errors.category}</span>}
        </div>

        {/* Date Picker */}
        <div className="form-group">
          <label htmlFor="date" className="form-label">
            Date
          </label>
          <input
            type="date"
            id="date"
            name="date"
            className={`form-input ${errors.date ? 'input-error' : ''}`}
            value={form.date}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.date && <span className="error-msg" id="date-error">{errors.date}</span>}
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn-submit" disabled={isSubmitting} id="btn-add-expense">
          {isSubmitting ? 'Saving...' : 'Add Expense'}
        </button>
      </form>

      {/* Notification Toast */}
      {notification && (
        <div className={`alert-toast ${notification.type === 'error' ? 'error' : ''}`} id="expense-alert">
          <span className="alert-title">
            {notification.type === 'error' ? 'Error: ' : 'Success: '}
          </span>
          <span>{notification.message}</span>
        </div>
      )}
    </div>
  );
};
export default ExpenseForm;
