# Expense Tracker AI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete personal expense tracking web app with dashboard analytics, CRUD operations, filtering, and CSV export.

**Architecture:** Next.js 14 App Router with client-side state via React Context + localStorage. Two pages (dashboard, expenses list). Recharts for data visualization. Dark mode UI with Tailwind CSS.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS v3, Recharts, next/font (Inter)

**Spec:** `docs/superpowers/specs/2026-03-23-expense-tracker-design.md`

---

## File Structure

```
app/
  layout.tsx              — root layout, providers, dark theme, navigation shell
  page.tsx                — dashboard page
  globals.css             — tailwind imports, dark theme base styles
  expenses/
    page.tsx              — expense list page
components/
  Navigation.tsx          — sidebar (desktop) + bottom tab bar (mobile)
  SummaryCard.tsx         — dashboard stat card (icon, label, value)
  CategoryBadge.tsx       — colored category pill
  ExpenseModal.tsx        — add/edit expense form modal with validation
  ConfirmDialog.tsx       — generic confirmation dialog
  ExpenseTable.tsx        — desktop table view of expenses
  ExpenseCards.tsx         — mobile card view of expenses
  Charts.tsx              — Recharts pie + bar chart wrappers
  FilterBar.tsx           — search, category, date range filters
  ExportButton.tsx        — CSV export button
lib/
  types.ts                — Expense, Category, ExpenseFilters, ExpenseSummary types
  constants.ts            — CATEGORIES config with colors, localStorage key
  utils.ts                — currency formatting, date helpers, CSV generation
  expenses-context.tsx    — React context, provider, useExpenses hook
```

---

### Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `tailwind.config.ts`, `postcss.config.mjs`, `next.config.ts`
- Create: `app/layout.tsx`, `app/page.tsx`, `app/globals.css`

- [ ] **Step 1: Initialize Next.js project**

Run: `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --use-npm`

- [ ] **Step 2: Install dependencies**

Run: `npm install recharts`

- [ ] **Step 3: Set up globals.css with dark theme base**

Replace `app/globals.css` with Tailwind imports and dark theme defaults:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #0a0a0a;
  --surface: #171717;
  --border: #262626;
  --text-primary: #fafafa;
  --text-secondary: #a3a3a3;
  --accent: #14b8a6;
  --accent-hover: #0d9488;
  --danger: #ef4444;
  --success: #22c55e;
}

body {
  background-color: var(--background);
  color: var(--text-primary);
}
```

- [ ] **Step 4: Set up root layout with Inter font**

`app/layout.tsx` — import Inter from `next/font/google`, apply to body, set metadata title/description.

- [ ] **Step 5: Create placeholder dashboard page**

`app/page.tsx` — simple "use client" component rendering "Expense Tracker" heading.

- [ ] **Step 6: Verify dev server runs**

Run: `npm run dev`
Expected: App loads at localhost:3000 with dark background and heading.

- [ ] **Step 7: Commit**

```bash
git init && git add -A && git commit -m "feat: scaffold Next.js project with dark theme"
```

---

### Task 2: Types, Constants, and Utilities

**Files:**
- Create: `lib/types.ts`
- Create: `lib/constants.ts`
- Create: `lib/utils.ts`

- [ ] **Step 1: Create types**

`lib/types.ts`:
```typescript
export type Category = 'Food' | 'Transportation' | 'Entertainment' | 'Shopping' | 'Bills' | 'Other';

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
```

- [ ] **Step 2: Create constants**

`lib/constants.ts`:
```typescript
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
```

- [ ] **Step 3: Create utility functions**

`lib/utils.ts`:
```typescript
import { Expense } from './types';

export function formatCurrency(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getCurrentMonth(): string {
  return new Date().toISOString().slice(0, 7); // YYYY-MM
}

export function getMonthLabel(yyyyMm: string): string {
  const [year, month] = yyyyMm.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
}

export function generateCSV(expenses: Expense[]): string {
  const header = 'Date,Description,Category,Amount';
  const rows = expenses.map(e =>
    `${e.date},"${e.description.replace(/"/g, '""')}",${e.category},${(e.amount / 100).toFixed(2)}`
  );
  return [header, ...rows].join('\n');
}

export function downloadCSV(csv: string, filename: string): void {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
```

- [ ] **Step 4: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No errors.

- [ ] **Step 5: Commit**

```bash
git add lib/ && git commit -m "feat: add types, constants, and utility functions"
```

---

### Task 3: Expense Context & State Management

**Files:**
- Create: `lib/expenses-context.tsx`

- [ ] **Step 1: Create the context provider**

`lib/expenses-context.tsx` — full implementation:
- `ExpenseContext` with `createContext`
- `ExpenseProvider` component:
  - State: `expenses: Expense[]`, initialized from localStorage on mount (via `useEffect`)
  - `addExpense`: generates id via `crypto.randomUUID()`, sets `createdAt`/`updatedAt`, prepends to array
  - `updateExpense`: finds by id, merges partial data, updates `updatedAt`
  - `deleteExpense`: filters by id
  - `getFilteredExpenses(filters)`: applies search (case-insensitive on description), category, startDate, endDate; returns sorted by date descending
  - `getSummary(month?)`: computes total, monthlyTotal, dailyAverage, topCategory, byCategory, monthlyTrend (last 6 months)
  - `useEffect` to persist to localStorage on every `expenses` change
- `useExpenses` hook: calls `useContext(ExpenseContext)`, throws if outside provider
- Mark with `'use client'`

- [ ] **Step 2: Wire provider into layout**

Modify `app/layout.tsx`: wrap `{children}` with `<ExpenseProvider>`.

- [ ] **Step 3: Verify app still loads**

Run: `npm run dev`
Expected: App loads without errors.

- [ ] **Step 4: Commit**

```bash
git add lib/expenses-context.tsx app/layout.tsx && git commit -m "feat: add expense context with localStorage persistence"
```

---

### Task 4: Navigation Component

**Files:**
- Create: `components/Navigation.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Build Navigation component**

`components/Navigation.tsx`:
- `'use client'` directive
- Uses `usePathname()` from `next/navigation` for active link highlighting
- Desktop (>= md): fixed left sidebar, 240px wide, dark surface background
  - App title "ExpenseTracker" at top
  - Nav links: Dashboard (`/`), Expenses (`/expenses`)
  - Active link highlighted with accent color + subtle background
- Mobile (< md): fixed bottom tab bar
  - Two tabs: Dashboard, Expenses
  - Icons (use simple SVG or unicode) + labels
  - Active tab highlighted

- [ ] **Step 2: Integrate into layout**

Modify `app/layout.tsx`:
- Add `<Navigation />` component
- Main content area: `ml-60` on desktop (md+), `pb-16` on mobile for bottom bar clearance
- Content wrapper with padding

- [ ] **Step 3: Create expenses page placeholder**

Create `app/expenses/page.tsx` with a simple "Expenses" heading so nav links work.

- [ ] **Step 4: Verify navigation works**

Run: `npm run dev`
Expected: Sidebar visible on desktop, bottom bar on mobile. Both links navigate correctly. Active states work.

- [ ] **Step 5: Commit**

```bash
git add components/Navigation.tsx app/layout.tsx app/expenses/ && git commit -m "feat: add responsive navigation with sidebar and bottom bar"
```

---

### Task 5: Dashboard — Summary Cards

**Files:**
- Create: `components/SummaryCard.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Build SummaryCard component**

`components/SummaryCard.tsx`:
- Props: `title: string`, `value: string`, `subtitle?: string`, `icon: React.ReactNode`
- Dark surface card with border, rounded corners
- Icon in accent-colored circle, title in secondary text, value in large primary text
- Optional subtitle below value in smaller secondary text

- [ ] **Step 2: Build dashboard page with summary cards**

`app/page.tsx`:
- `'use client'` directive
- Calls `useExpenses()` to get `getSummary()`
- 4-card grid (2x2 on desktop, stacked on mobile):
  1. Total Spending — `formatCurrency(summary.total)`
  2. This Month — `formatCurrency(summary.monthlyTotal)`
  3. Daily Average — `formatCurrency(summary.dailyAverage)`
  4. Top Category — category name + amount, or "No data" if null
- Simple SVG icons for each card (dollar sign, calendar, chart, tag)

- [ ] **Step 3: Verify dashboard renders**

Run: `npm run dev`
Expected: Four summary cards visible, all showing $0.00 / "No data" (no expenses yet).

- [ ] **Step 4: Commit**

```bash
git add components/SummaryCard.tsx app/page.tsx && git commit -m "feat: add dashboard summary cards"
```

---

### Task 6: Dashboard — Charts

**Files:**
- Create: `components/Charts.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Build Charts component**

`components/Charts.tsx`:
- `'use client'` directive
- Two exported components:

**`CategoryPieChart`:**
- Props: `data: { category: Category; amount: number }[]`
- Recharts `PieChart` with `Pie`, `Cell`, `Tooltip`, `Legend`
- Colors from `getCategoryColor()`
- Custom tooltip showing category name + formatted amount
- Empty state: centered text "No spending data yet"
- `ResponsiveContainer` wrapper

**`MonthlyBarChart`:**
- Props: `data: { month: string; amount: number }[]`
- Recharts `BarChart` with `Bar`, `XAxis`, `YAxis`, `Tooltip`, `CartesianGrid`
- Accent color for bars
- Custom tooltip showing month + formatted amount
- Labels via `getMonthLabel()` on XAxis
- Empty state: centered text "No spending data yet"
- `ResponsiveContainer` wrapper

- [ ] **Step 2: Add charts to dashboard**

Modify `app/page.tsx`:
- Below summary cards, two-column grid (stacked on mobile):
  - Left: "Spending by Category" heading + `<CategoryPieChart>`
  - Right: "Monthly Trend" heading + `<MonthlyBarChart>`
- Both in dark surface cards with padding

- [ ] **Step 3: Verify charts render**

Run: `npm run dev`
Expected: Two chart areas visible with empty state messages.

- [ ] **Step 4: Commit**

```bash
git add components/Charts.tsx app/page.tsx && git commit -m "feat: add pie and bar charts to dashboard"
```

---

### Task 7: Category Badge

**Files:**
- Create: `components/CategoryBadge.tsx`

- [ ] **Step 1: Build CategoryBadge**

`components/CategoryBadge.tsx`:
- Props: `category: Category`
- Renders a small pill/badge with category name
- Background color derived from `getCategoryColor()` at 20% opacity
- Text color matches the category color
- Rounded-full, small padding, text-xs font

- [ ] **Step 2: Commit**

```bash
git add components/CategoryBadge.tsx && git commit -m "feat: add CategoryBadge component"
```

---

### Task 8: Confirm Dialog

**Files:**
- Create: `components/ConfirmDialog.tsx`

- [ ] **Step 1: Build ConfirmDialog**

`components/ConfirmDialog.tsx`:
- `'use client'` directive
- Props: `open: boolean`, `title: string`, `message: string`, `onConfirm: () => void`, `onCancel: () => void`, `confirmLabel?: string` (default "Delete"), `variant?: 'danger' | 'default'`
- Modal overlay (semi-transparent black backdrop)
- Centered card with title, message, two buttons (Cancel in neutral, Confirm in danger/accent)
- Close on Escape key
- Close on backdrop click

- [ ] **Step 2: Commit**

```bash
git add components/ConfirmDialog.tsx && git commit -m "feat: add ConfirmDialog component"
```

---

### Task 9: Expense Modal (Add/Edit Form)

**Files:**
- Create: `components/ExpenseModal.tsx`

- [ ] **Step 1: Build ExpenseModal**

`components/ExpenseModal.tsx`:
- `'use client'` directive
- Props: `open: boolean`, `onClose: () => void`, `expense?: Expense` (if provided, edit mode), `onSave: (data: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => void`
- Modal overlay + centered card (same pattern as ConfirmDialog)
- Title: "Add Expense" or "Edit Expense"
- Form fields:
  - **Amount:** number input with `$` prefix, step="0.01", min="0.01". Stores as display dollars, converts to cents on save.
  - **Category:** `<select>` with all categories from CATEGORIES
  - **Description:** text input, required
  - **Date:** `<input type="date">`, defaults to today for new expenses
- Local state for form values and validation errors
- Validation on submit: amount > 0, description not empty, date not empty
- Error messages shown below each invalid field in red text
- Auto-focus on amount field when opened
- Close on Escape, close on backdrop click
- Pre-fill all fields when `expense` prop is provided

- [ ] **Step 2: Verify modal renders**

Temporarily add a button to the expenses page that opens the modal. Test add mode.

- [ ] **Step 3: Commit**

```bash
git add components/ExpenseModal.tsx && git commit -m "feat: add expense modal with form validation"
```

---

### Task 10: Expense List — Table and Cards

**Files:**
- Create: `components/ExpenseTable.tsx`
- Create: `components/ExpenseCards.tsx`

- [ ] **Step 1: Build ExpenseTable (desktop)**

`components/ExpenseTable.tsx`:
- Props: `expenses: Expense[]`, `onEdit: (expense: Expense) => void`, `onDelete: (expense: Expense) => void`
- Table with columns: Date, Description, Category, Amount, Actions
- Dark surface styling, subtle row hover
- Date formatted via `formatDate()`
- Category shown as `<CategoryBadge>`
- Amount formatted via `formatCurrency()`
- Actions: Edit button (pencil icon), Delete button (trash icon, red on hover)
- Empty state row: "No expenses found"
- Hidden on mobile (< md)

- [ ] **Step 2: Build ExpenseCards (mobile)**

`components/ExpenseCards.tsx`:
- Same props as ExpenseTable
- Card-based layout for mobile
- Each card: date + category badge on top row, description below, amount right-aligned large text
- Swipe or tap to reveal edit/delete (simple: just show buttons)
- Visible only on mobile (< md), hidden on desktop

- [ ] **Step 3: Commit**

```bash
git add components/ExpenseTable.tsx components/ExpenseCards.tsx && git commit -m "feat: add expense table and mobile card views"
```

---

### Task 11: Filter Bar & Export

**Files:**
- Create: `components/FilterBar.tsx`
- Create: `components/ExportButton.tsx`

- [ ] **Step 1: Build FilterBar**

`components/FilterBar.tsx`:
- `'use client'` directive
- Props: `filters: ExpenseFilters`, `onFiltersChange: (filters: ExpenseFilters) => void`
- Row layout (wraps on mobile):
  - Search input with magnifying glass icon, placeholder "Search expenses..."
  - Category select: "All Categories" + each category
  - Start date input
  - End date input
  - Clear filters button (only visible when any filter is active)
- Search is debounced (300ms) via `useEffect` + `setTimeout`

- [ ] **Step 2: Build ExportButton**

`components/ExportButton.tsx`:
- Props: `expenses: Expense[]`
- Button with download icon
- On click: calls `generateCSV()` then `downloadCSV()` with filename `expenses-YYYY-MM-DD.csv`
- Disabled when no expenses

- [ ] **Step 3: Commit**

```bash
git add components/FilterBar.tsx components/ExportButton.tsx && git commit -m "feat: add filter bar and CSV export"
```

---

### Task 12: Expenses Page — Full Assembly

**Files:**
- Modify: `app/expenses/page.tsx`

- [ ] **Step 1: Assemble the expenses page**

`app/expenses/page.tsx`:
- `'use client'` directive
- State: `filters: ExpenseFilters`, `modalOpen: boolean`, `editingExpense: Expense | null`, `deleteTarget: Expense | null`
- Uses `useExpenses()` for CRUD and filtering
- Layout:
  - Header row: "Expenses" title, count badge, ExportButton, "Add Expense" button (accent colored)
  - FilterBar below header
  - ExpenseTable (desktop) + ExpenseCards (mobile) showing filtered results
  - ExpenseModal for add/edit
  - ConfirmDialog for delete confirmation
- Wire up all handlers:
  - Add: open modal with no expense, onSave calls `addExpense`
  - Edit: open modal with expense, onSave calls `updateExpense`
  - Delete: open confirm dialog, onConfirm calls `deleteExpense`

- [ ] **Step 2: Verify full CRUD flow**

Run: `npm run dev`, navigate to /expenses
Test: Add an expense, verify it appears. Edit it, verify changes. Delete it, verify removal. Refresh page, verify localStorage persistence.

- [ ] **Step 3: Commit**

```bash
git add app/expenses/page.tsx && git commit -m "feat: assemble expenses page with CRUD, filters, and export"
```

---

### Task 13: Dashboard — Recent Expenses & Final Polish

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Add recent expenses to dashboard**

Modify `app/page.tsx`:
- Below charts, add "Recent Expenses" section
- Show last 5 expenses in a compact list (date, description, category badge, amount)
- "View All" link to `/expenses`
- Empty state: "No expenses yet. Add your first expense!"

- [ ] **Step 2: Full integration test**

Run: `npm run dev`
Test flow:
1. Dashboard shows empty states
2. Navigate to Expenses, add 5+ expenses across different categories and dates
3. Return to Dashboard — verify summary cards update, charts populate, recent expenses show
4. Test filters on expenses page
5. Test CSV export
6. Test edit and delete
7. Refresh browser — verify all data persists
8. Test on mobile viewport (Chrome DevTools responsive mode)

- [ ] **Step 3: Fix any issues found**

Address any bugs or visual issues discovered during testing.

- [ ] **Step 4: Verify production build**

Run: `npm run build`
Expected: Build completes without errors.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: complete dashboard with recent expenses and final polish"
```

---

## Execution Notes

- All components using hooks, context, or browser APIs need `'use client'` directive
- Recharts components must be in client components
- Amount handling: user inputs dollars (e.g., 45.99), stored as cents (4599), displayed as formatted currency
- localStorage: read on mount only (avoid hydration mismatch), write on every change
- Sort order: expenses sorted by date descending (most recent first)
- Category filter: single select with "All" option
