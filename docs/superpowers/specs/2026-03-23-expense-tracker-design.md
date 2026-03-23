# Expense Tracker AI — Design Spec

## Overview

A personal expense tracking web app built with Next.js 14 (App Router), TypeScript, and Tailwind CSS. Dark mode UI with Recharts for data visualization. All data persisted to localStorage — no backend.

## Data Model

```typescript
interface Expense {
  id: string;           // crypto.randomUUID()
  amount: number;       // stored in cents as integer
  category: Category;
  description: string;
  date: string;         // YYYY-MM-DD
  createdAt: string;    // ISO datetime
  updatedAt: string;    // ISO datetime
}

type Category = 'Food' | 'Transportation' | 'Entertainment' | 'Shopping' | 'Bills' | 'Other';

const CATEGORIES: { value: Category; label: string; color: string }[]
// Each category gets a distinct color for charts and badges
```

## Pages & Routing

### Layout (`app/layout.tsx`)
- Dark theme applied globally
- Sidebar navigation (desktop) with app title and nav links
- Bottom tab bar (mobile, < 768px)
- `ExpenseProvider` context wrapping all children

### Dashboard (`app/page.tsx`)
- **Summary cards (4):**
  - Total spending (all time)
  - This month's spending
  - Daily average (current month)
  - Top category (current month, by total)
- **Pie chart:** Spending by category (current month, Recharts `PieChart`)
- **Bar chart:** Monthly spending trend, last 6 months (Recharts `BarChart`)
- **Recent expenses:** Last 5 entries, linked to full list

### Expenses Page (`app/expenses/page.tsx`)
- **Add Expense button** — opens modal
- **Filter bar:**
  - Text search (filters on description, debounced)
  - Category dropdown (multi-select or single with "All")
  - Date range: start date + end date (native `<input type="date">`)
  - Clear filters button
- **Expense list:**
  - Desktop: table layout (date, description, category, amount, actions)
  - Mobile: card-based list
  - Click row to edit (opens modal pre-filled)
  - Delete button with confirmation dialog
- **CSV Export button** — exports currently filtered results
- **Empty state** when no expenses match filters

## Components

### `ExpenseModal`
- Used for both add and edit
- Fields: amount (number input with $ prefix), category (select), description (text), date (native date picker)
- Validation: amount > 0, description required (min 1 char), date required
- Visual error states on invalid fields
- Save / Cancel buttons
- Auto-focus on amount field when opened

### `ConfirmDialog`
- Generic confirmation modal
- Used for delete confirmation
- Title, message, confirm/cancel buttons

### `SummaryCard`
- Icon, label, value display
- Used on dashboard

### `CategoryBadge`
- Colored pill showing category name
- Color derived from category config

### `ExpenseForm` (inside modal)
- Controlled form with local state
- Validates on submit
- Formats currency on blur

## State Management

### `useExpenses` hook + `ExpenseContext`

```typescript
interface ExpenseContextValue {
  expenses: Expense[];
  addExpense: (data: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateExpense: (id: string, data: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;
  getFilteredExpenses: (filters: ExpenseFilters) => Expense[];
  getSummary: (month?: string) => ExpenseSummary;
}

interface ExpenseFilters {
  search?: string;
  category?: Category | 'All';
  startDate?: string;
  endDate?: string;
}

interface ExpenseSummary {
  total: number;
  monthlyTotal: number;
  dailyAverage: number;
  topCategory: { category: Category; amount: number } | null;
  byCategory: { category: Category; amount: number }[];
  monthlyTrend: { month: string; amount: number }[];
}
```

- Reads from localStorage on mount
- Writes to localStorage on every mutation
- Memoized computed values

## localStorage Schema

Key: `expense-tracker-expenses`
Value: JSON stringified `Expense[]`

## CSV Export

Format:
```
Date,Description,Category,Amount
2026-03-23,Groceries,Food,45.99
```

- Uses filtered expenses (respects current filters)
- Triggers browser download via Blob URL
- Amount formatted as dollars (not cents)

## Visual Design

### Color Palette
- Background: `#0a0a0a` (page), `#171717` (cards/surfaces)
- Borders: `#262626`
- Text: `#fafafa` (primary), `#a3a3a3` (secondary)
- Accent: teal/cyan (`#14b8a6` primary, `#0d9488` hover)
- Category colors: distinct, muted palette for chart segments and badges
- Danger: `#ef4444` for delete actions
- Success: `#22c55e` for confirmations

### Typography
- System font stack (Inter if available via next/font)
- Generous spacing, clear hierarchy

### Responsive Breakpoints
- Mobile: < 768px — bottom nav, stacked cards, card-based expense list
- Desktop: >= 768px — sidebar nav, grid layouts, table expense list

## Tech Stack

- Next.js 14 (App Router)
- TypeScript (strict)
- Tailwind CSS v3
- Recharts (pie + bar charts)
- next/font for Inter

## File Structure

```
app/
  layout.tsx          — root layout, providers, navigation
  page.tsx            — dashboard
  globals.css         — tailwind imports, dark theme base styles
  expenses/
    page.tsx          — expense list page
components/
  Navigation.tsx      — sidebar (desktop) + bottom bar (mobile)
  SummaryCard.tsx     — dashboard stat card
  CategoryBadge.tsx   — colored category pill
  ExpenseModal.tsx    — add/edit expense form modal
  ConfirmDialog.tsx   — generic confirmation dialog
  ExpenseTable.tsx    — desktop table view
  ExpenseCards.tsx    — mobile card view
  Charts.tsx          — pie chart + bar chart (Recharts wrappers)
  FilterBar.tsx       — search, category, date range filters
  ExportButton.tsx    — CSV export
lib/
  types.ts            — TypeScript interfaces and types
  constants.ts        — categories config, colors
  utils.ts            — currency formatting, date helpers, CSV generation
  expenses-context.tsx — React context + provider + useExpenses hook
```

## Error Handling

- Form validation errors shown inline below fields
- localStorage read failures fall back to empty array
- Charts handle empty data gracefully (show empty state message)

## Out of Scope

- Authentication / user accounts
- Backend / database
- Multi-currency support
- Recurring expenses
- Budget goals/limits
- Data import
