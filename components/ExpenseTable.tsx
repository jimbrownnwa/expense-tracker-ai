import { Expense } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { CategoryBadge } from '@/components/CategoryBadge';

interface ExpenseTableProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
}

export function ExpenseTable({ expenses, onEdit, onDelete }: ExpenseTableProps) {
  return (
    <div className="hidden md:block w-full bg-[#171717] border border-[#262626] rounded-xl overflow-hidden">
      <table className="w-full">
        <thead className="bg-[#0a0a0a]">
          <tr>
            <th className="px-4 py-3 text-left text-xs text-[#a3a3a3] uppercase tracking-wider">Date</th>
            <th className="px-4 py-3 text-left text-xs text-[#a3a3a3] uppercase tracking-wider">Description</th>
            <th className="px-4 py-3 text-left text-xs text-[#a3a3a3] uppercase tracking-wider">Category</th>
            <th className="px-4 py-3 text-right text-xs text-[#a3a3a3] uppercase tracking-wider">Amount</th>
            <th className="px-4 py-3 text-right text-xs text-[#a3a3a3] uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-4 py-8 text-center text-[#a3a3a3]">
                No expenses found
              </td>
            </tr>
          ) : (
            expenses.map((expense) => (
              <tr
                key={expense.id}
                className="border-t border-[#262626] hover:bg-[#1f1f1f] transition"
              >
                <td className="px-4 py-3 text-sm text-[#a3a3a3]">{formatDate(expense.date)}</td>
                <td className="px-4 py-3 text-sm text-[#fafafa]">{expense.description}</td>
                <td className="px-4 py-3">
                  <CategoryBadge category={expense.category} />
                </td>
                <td className="px-4 py-3 text-sm font-medium text-[#fafafa] text-right">
                  {formatCurrency(expense.amount)}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(expense)}
                      className="text-[#a3a3a3] hover:text-[#14b8a6] transition-colors"
                      aria-label="Edit expense"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => onDelete(expense)}
                      className="text-[#a3a3a3] hover:text-[#ef4444] transition-colors"
                      aria-label="Delete expense"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
