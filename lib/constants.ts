import { Category } from './types';

export const STORAGE_KEY = 'expense-tracker-expenses';

export const CATEGORIES: { value: Category; label: string; color: string }[] = [
  { value: 'Food', label: 'Food', color: '#f97316' },
  { value: 'Transportation', label: 'Transportation', color: '#3b82f6' },
  { value: 'Entertainment', label: 'Entertainment', color: '#a855f7' },
  { value: 'Shopping', label: 'Shopping', color: '#ec4899' },
  { value: 'Bills', label: 'Bills', color: '#eab308' },
  { value: 'Other', label: 'Other', color: '#6b7280' },
];

export const getCategoryColor = (category: Category): string => {
  return CATEGORIES.find(c => c.value === category)?.color ?? '#6b7280';
};
