'use client';

import { Category } from '@/lib/types';
import { useExpenses } from '@/lib/expenses-context';

export function CategoryBadge({ category }: { category: Category }) {
  const { getCategoryColor } = useExpenses();
  const color = getCategoryColor(category);
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
      style={{
        backgroundColor: `${color}20`,
        color: color,
      }}
    >
      {category}
    </span>
  );
}
