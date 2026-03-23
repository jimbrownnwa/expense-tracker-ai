import { Category } from '@/lib/types';
import { getCategoryColor } from '@/lib/constants';

export function CategoryBadge({ category }: { category: Category }) {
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
