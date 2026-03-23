'use client';

import Link from 'next/link';
import { useExpenses } from '@/lib/expenses-context';
import { formatCurrency, formatDate } from '@/lib/utils';
import SummaryCard from '@/components/SummaryCard';
import { CategoryPieChart, MonthlyBarChart } from '@/components/Charts';
import { CategoryBadge } from '@/components/CategoryBadge';

function DollarIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v12M9 9.5c0-1.1.9-2 2-2h2a2 2 0 0 1 0 4h-2a2 2 0 0 0 0 4h2a2 2 0 0 0 2-2" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function TrendingUpIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  );
}

export default function Home() {
  const { expenses, getSummary } = useExpenses();
  const summary = getSummary();
  const recentExpenses = [...expenses].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  const topCategoryValue = summary.topCategory
    ? `${summary.topCategory.category} · ${formatCurrency(summary.topCategory.amount)}`
    : 'No data';

  return (
    <main className="flex-1 p-6">
      <h1 className="text-2xl font-bold text-[#fafafa]">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <SummaryCard
          title="Total Spending"
          value={formatCurrency(summary.total)}
          icon={<DollarIcon />}
        />
        <SummaryCard
          title="This Month"
          value={formatCurrency(summary.monthlyTotal)}
          icon={<CalendarIcon />}
        />
        <SummaryCard
          title="Daily Average"
          value={formatCurrency(summary.dailyAverage)}
          icon={<TrendingUpIcon />}
        />
        <SummaryCard
          title="Top Category"
          value={summary.topCategory ? summary.topCategory.category : 'No data'}
          subtitle={summary.topCategory ? formatCurrency(summary.topCategory.amount) : undefined}
          icon={<TagIcon />}
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-[#171717] border border-[#262626] rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">Spending by Category</h2>
          <CategoryPieChart data={summary.byCategory} />
        </div>
        <div className="bg-[#171717] border border-[#262626] rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">Monthly Trend</h2>
          <MonthlyBarChart data={summary.monthlyTrend} />
        </div>
      </div>
      <div className="bg-[#171717] border border-[#262626] rounded-xl p-6 mt-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Recent Expenses</h2>
          <Link href="/expenses" className="text-sm text-[#14b8a6] hover:text-[#0d9488]">
            View All →
          </Link>
        </div>
        {recentExpenses.length === 0 ? (
          <p className="text-[#a3a3a3] text-center py-8">No expenses yet. Add your first expense!</p>
        ) : (
          <ul>
            {recentExpenses.map((expense, index) => (
              <li
                key={expense.id}
                className={`flex items-center justify-between py-3${index > 0 ? ' border-t border-[#262626]' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <CategoryBadge category={expense.category} />
                  <div>
                    <p className="text-sm text-[#fafafa]">{expense.description}</p>
                    <p className="text-xs text-[#a3a3a3]">{formatDate(expense.date)}</p>
                  </div>
                </div>
                <span className="text-sm font-medium text-[#fafafa]">{formatCurrency(expense.amount)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
