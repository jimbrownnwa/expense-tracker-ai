export type Category = string;

export interface CategoryDefinition {
  value: string;
  label: string;
  color: string;
}

export interface Expense {
  id: string;
  amount: number;        // cents
  category: Category;
  description: string;
  date: string;          // YYYY-MM-DD
  createdAt: string;     // ISO datetime
  updatedAt: string;     // ISO datetime
}

export interface ExpenseFilters {
  search?: string;
  category?: Category | 'All';
  startDate?: string;
  endDate?: string;
}

export interface ExpenseSummary {
  total: number;
  monthlyTotal: number;
  dailyAverage: number;
  topCategory: { category: Category; amount: number } | null;
  byCategory: { category: Category; amount: number }[];
  monthlyTrend: { month: string; amount: number }[];
}
