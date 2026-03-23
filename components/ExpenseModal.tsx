'use client';

import { useEffect, useRef, useState } from 'react';
import { CATEGORIES } from '@/lib/constants';
import { Category, Expense } from '@/lib/types';

interface ExpenseModalProps {
  open: boolean;
  onClose: () => void;
  expense?: Expense;
  onSave: (data: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

export default function ExpenseModal({ open, onClose, expense, onSave }: ExpenseModalProps) {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Food');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const amountRef = useRef<HTMLInputElement>(null);

  // Reset/pre-fill form when modal opens or expense changes
  useEffect(() => {
    if (!open) return;

    if (expense) {
      setAmount((expense.amount / 100).toFixed(2));
      setCategory(expense.category);
      setDescription(expense.description);
      setDate(expense.date);
    } else {
      setAmount('');
      setCategory('Food');
      setDescription('');
      setDate(new Date().toISOString().slice(0, 10));
    }

    setErrors({});
  }, [open, expense]);

  // Auto-focus amount field when opened
  useEffect(() => {
    if (open) {
      // Small delay to ensure the DOM is ready
      const timer = setTimeout(() => {
        amountRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [open]);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    const parsedAmount = parseFloat(amount);
    if (!amount || isNaN(parsedAmount) || parsedAmount <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }

    if (!description.trim()) {
      newErrors.description = 'Please enter a description';
    }

    if (!date) {
      newErrors.date = 'Please select a date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    onSave({
      amount: Math.round(parseFloat(amount) * 100),
      category,
      description: description.trim(),
      date,
    });

    onClose();
  };

  const inputClassName =
    'bg-[#0a0a0a] border border-[#262626] rounded-lg px-3 py-2 text-[#fafafa] w-full focus:outline-none focus:border-[#404040]';

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="bg-[#171717] border border-[#262626] rounded-xl p-6 max-w-lg w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title */}
        <h2 className="text-lg font-semibold text-[#fafafa] mb-5">
          {expense ? 'Edit Expense' : 'Add Expense'}
        </h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col gap-4">
            {/* Amount */}
            <div>
              <label className="block text-sm text-[#a3a3a3] mb-1">Amount</label>
              <div className="flex items-center gap-2">
                <span className="text-[#a3a3a3]">$</span>
                <input
                  ref={amountRef}
                  type="number"
                  step="0.01"
                  min="0.01"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className={inputClassName}
                />
              </div>
              {errors.amount && (
                <p className="text-xs text-[#ef4444] mt-1">{errors.amount}</p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm text-[#a3a3a3] mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className={inputClassName}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm text-[#a3a3a3] mb-1">Description</label>
              <input
                type="text"
                placeholder="What did you spend on?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={inputClassName}
              />
              {errors.description && (
                <p className="text-xs text-[#ef4444] mt-1">{errors.description}</p>
              )}
            </div>

            {/* Date */}
            <div>
              <label className="block text-sm text-[#a3a3a3] mb-1">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                style={{ colorScheme: 'dark' }}
                className={inputClassName}
              />
              {errors.date && (
                <p className="text-xs text-[#ef4444] mt-1">{errors.date}</p>
              )}
            </div>
          </div>

          {/* Buttons row */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm text-[#a3a3a3] hover:text-[#fafafa] bg-[#262626] hover:bg-[#333] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#14b8a6] hover:bg-[#0d9488] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
