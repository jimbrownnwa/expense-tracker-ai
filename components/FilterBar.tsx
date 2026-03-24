'use client';

import { useState, useEffect } from 'react';
import { ExpenseFilters } from '@/lib/types';
import { useExpenses } from '@/lib/expenses-context';

interface FilterBarProps {
  filters: ExpenseFilters;
  onFiltersChange: (filters: ExpenseFilters) => void;
}

export default function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const { categories } = useExpenses();
  const [searchInput, setSearchInput] = useState(filters.search ?? '');

  useEffect(() => {
    const timer = setTimeout(() => {
      onFiltersChange({ ...filters, search: searchInput });
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const hasActiveFilters =
    searchInput !== '' ||
    (filters.category && filters.category !== 'All') ||
    !!filters.startDate ||
    !!filters.endDate;

  const handleClearFilters = () => {
    setSearchInput('');
    onFiltersChange({ search: '', category: 'All', startDate: '', endDate: '' });
  };

  return (
    <div className="flex flex-wrap gap-3 items-center">
      {/* Search input */}
      <div className="relative flex-1 min-w-[200px]">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a3a3a3]">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </span>
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search expenses..."
          className="w-full bg-[#171717] border border-[#262626] rounded-lg pl-10 pr-3 py-2 text-sm text-[#fafafa] placeholder-[#6b7280]"
        />
      </div>

      {/* Category select */}
      <select
        value={filters.category ?? 'All'}
        onChange={(e) =>
          onFiltersChange({ ...filters, category: e.target.value as ExpenseFilters['category'] })
        }
        className="bg-[#171717] border border-[#262626] rounded-lg px-3 py-2 text-sm text-[#fafafa]"
      >
        <option value="All">All Categories</option>
        {categories.map((cat) => (
          <option key={cat.value} value={cat.value}>
            {cat.label}
          </option>
        ))}
      </select>

      {/* Start date */}
      <input
        type="date"
        value={filters.startDate ?? ''}
        onChange={(e) => onFiltersChange({ ...filters, startDate: e.target.value })}
        className="bg-[#171717] border border-[#262626] rounded-lg px-3 py-2 text-sm text-[#fafafa]"
        style={{ colorScheme: 'dark' }}
        aria-label="Start date"
      />

      {/* End date */}
      <input
        type="date"
        value={filters.endDate ?? ''}
        onChange={(e) => onFiltersChange({ ...filters, endDate: e.target.value })}
        className="bg-[#171717] border border-[#262626] rounded-lg px-3 py-2 text-sm text-[#fafafa]"
        style={{ colorScheme: 'dark' }}
        aria-label="End date"
      />

      {/* Clear filters button */}
      {hasActiveFilters && (
        <button
          onClick={handleClearFilters}
          className="text-xs text-[#a3a3a3] hover:text-[#fafafa] flex items-center gap-1"
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Clear
        </button>
      )}
    </div>
  );
}
