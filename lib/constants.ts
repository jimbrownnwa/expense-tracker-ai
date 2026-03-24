import { CategoryDefinition } from './types';

export const STORAGE_KEY = 'expense-tracker-expenses';
export const CATEGORIES_STORAGE_KEY = 'expense-tracker-categories';

export const DEFAULT_CATEGORIES: CategoryDefinition[] = [
  { value: 'Food', label: 'Food', color: '#f97316' },
  { value: 'Transportation', label: 'Transportation', color: '#3b82f6' },
  { value: 'Entertainment', label: 'Entertainment', color: '#a855f7' },
  { value: 'Shopping', label: 'Shopping', color: '#ec4899' },
  { value: 'Bills', label: 'Bills', color: '#eab308' },
  { value: 'Other', label: 'Other', color: '#6b7280' },
];

export const PRESET_COLORS = [
  '#f97316', '#3b82f6', '#a855f7', '#ec4899',
  '#eab308', '#6b7280', '#14b8a6', '#ef4444',
  '#22c55e', '#06b6d4', '#8b5cf6', '#f43f5e',
];
