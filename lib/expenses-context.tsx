'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { Category, CategoryDefinition, Expense, ExpenseFilters, ExpenseSummary } from './types';
import { CATEGORIES_STORAGE_KEY, DEFAULT_CATEGORIES, STORAGE_KEY } from './constants';
import { getCurrentMonth, getMonthLabel } from './utils';

interface ExpenseContextValue {
  expenses: Expense[];
  categories: CategoryDefinition[];
  addExpense: (data: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateExpense: (id: string, data: Partial<Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>>) => void;
  deleteExpense: (id: string) => void;
  addCategory: (category: CategoryDefinition) => void;
  getFilteredExpenses: (filters: ExpenseFilters) => Expense[];
  getSummary: (month?: string) => ExpenseSummary;
  getCategoryColor: (category: Category) => string;
}

const ExpenseContext = createContext<ExpenseContextValue | null>(null);

export function ExpenseProvider({ children }: { children: React.ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [customCategories, setCustomCategories] = useState<CategoryDefinition[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Merged list: defaults + custom
  const categories = [...DEFAULT_CATEGORIES, ...customCategories];

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setExpenses(JSON.parse(stored) as Expense[]);
      }
    } catch {
      // ignore parse errors
    }
    try {
      const storedCats = localStorage.getItem(CATEGORIES_STORAGE_KEY);
      if (storedCats) {
        setCustomCategories(JSON.parse(storedCats) as CategoryDefinition[]);
      }
    } catch {
      // ignore parse errors
    }
    setLoaded(true);
  }, []);

  // Persist expenses
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch {
      // ignore storage errors
    }
  }, [expenses, loaded]);

  // Persist custom categories
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(customCategories));
    } catch {
      // ignore storage errors
    }
  }, [customCategories, loaded]);

  function addExpense(data: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) {
    const now = new Date().toISOString();
    const newExpense: Expense = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    setExpenses(prev => [newExpense, ...prev]);
  }

  function updateExpense(
    id: string,
    data: Partial<Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>>
  ) {
    setExpenses(prev =>
      prev.map(expense =>
        expense.id === id
          ? { ...expense, ...data, updatedAt: new Date().toISOString() }
          : expense
      )
    );
  }

  function deleteExpense(id: string) {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
  }

  function addCategory(category: CategoryDefinition) {
    // Don't add if a category with the same value already exists
    const exists = categories.some(
      c => c.value.toLowerCase() === category.value.toLowerCase()
    );
    if (exists) return;
    setCustomCategories(prev => [...prev, category]);
  }

  function getCategoryColor(category: Category): string {
    return categories.find(c => c.value === category)?.color ?? '#6b7280';
  }

  function getFilteredExpenses(filters: ExpenseFilters): Expense[] {
    const { search, category, startDate, endDate } = filters;

    return expenses
      .filter(expense => {
        if (search && search.trim() !== '') {
          if (!expense.description.toLowerCase().includes(search.toLowerCase())) {
            return false;
          }
        }
        if (category && category !== 'All') {
          if (expense.category !== category) {
            return false;
          }
        }
        if (startDate && expense.date < startDate) {
          return false;
        }
        if (endDate && expense.date > endDate) {
          return false;
        }
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  function getSummary(month?: string): ExpenseSummary {
    const currentMonth = month ?? getCurrentMonth();
    const today = new Date();
    const dayOfMonth = today.getDate();

    const total = expenses.reduce((sum, e) => sum + e.amount, 0);

    const monthlyExpenses = expenses.filter(e => e.date.startsWith(currentMonth));
    const monthlyTotal = monthlyExpenses.reduce((sum, e) => sum + e.amount, 0);

    const dailyAverage = dayOfMonth > 0 ? Math.round(monthlyTotal / dayOfMonth) : 0;

    const categoryMap = new Map<Category, number>();
    for (const expense of monthlyExpenses) {
      categoryMap.set(expense.category, (categoryMap.get(expense.category) ?? 0) + expense.amount);
    }

    const byCategory: { category: Category; amount: number }[] = Array.from(
      categoryMap.entries()
    ).map(([category, amount]) => ({ category, amount }));

    let topCategory: { category: Category; amount: number } | null = null;
    for (const entry of byCategory) {
      if (!topCategory || entry.amount > topCategory.amount) {
        topCategory = entry;
      }
    }

    const monthlyTrend: { month: string; amount: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const yyyyMm = d.toISOString().slice(0, 7);
      const label = getMonthLabel(yyyyMm);
      const amount = expenses
        .filter(e => e.date.startsWith(yyyyMm))
        .reduce((sum, e) => sum + e.amount, 0);
      monthlyTrend.push({ month: label, amount });
    }

    return {
      total,
      monthlyTotal,
      dailyAverage,
      topCategory,
      byCategory,
      monthlyTrend,
    };
  }

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        categories,
        addExpense,
        updateExpense,
        deleteExpense,
        addCategory,
        getFilteredExpenses,
        getSummary,
        getCategoryColor,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses(): ExpenseContextValue {
  const ctx = useContext(ExpenseContext);
  if (!ctx) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return ctx;
}
