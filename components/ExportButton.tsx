'use client';

import { Expense } from '@/lib/types';
import { generateCSV, downloadCSV } from '@/lib/utils';

interface ExportButtonProps {
  expenses: Expense[];
}

export default function ExportButton({ expenses }: ExportButtonProps) {
  const handleExport = () => {
    const csv = generateCSV(expenses);
    const filename = `expenses-${new Date().toISOString().slice(0, 10)}.csv`;
    downloadCSV(csv, filename);
  };

  const isDisabled = expenses.length === 0;

  return (
    <button
      onClick={handleExport}
      disabled={isDisabled}
      className={`flex items-center gap-2 bg-[#262626] hover:bg-[#333] text-[#a3a3a3] hover:text-[#fafafa] px-3 py-2 rounded-lg text-sm transition${isDisabled ? ' opacity-50 cursor-not-allowed' : ''}`}
    >
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
      Export CSV
    </button>
  );
}
