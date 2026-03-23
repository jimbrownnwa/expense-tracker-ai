import { Expense } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { CategoryBadge } from '@/components/CategoryBadge';

interface ExpenseCardsProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
}

export function ExpenseCards({ expenses, onEdit, onDelete }: ExpenseCardsProps) {
  return (
    <div className="md:hidden">
      {expenses.length === 0 ? (
        <p className="text-center text-[#a3a3a3] py-8">No expenses found</p>
      ) : (
        <div className="space-y-3">
          {expenses.map((expense) => (
            <div
              key={expense.id}
              className="bg-[#171717] border border-[#262626] rounded-xl p-4"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center">
                  <CategoryBadge category={expense.category} />
                  <span className="text-xs text-[#a3a3a3] ml-2">{formatDate(expense.date)}</span>
                </div>
                <span className="text-lg font-bold text-[#fafafa]">
                  {formatCurrency(expense.amount)}
                </span>
              </div>
              <p className="text-sm text-[#fafafa] mt-2">{expense.description}</p>
              <div className="flex justify-end gap-2 mt-3">
                <button
                  onClick={() => onEdit(expense)}
                  className="text-xs text-[#a3a3a3] hover:text-[#14b8a6] flex items-center gap-1 transition-colors"
                  aria-label="Edit expense"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit
                </button>
                <button
                  onClick={() => onDelete(expense)}
                  className="text-xs text-[#a3a3a3] hover:text-[#ef4444] flex items-center gap-1 transition-colors"
                  aria-label="Delete expense"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
