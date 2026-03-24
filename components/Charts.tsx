'use client';

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Category } from '@/lib/types';
import { useExpenses } from '@/lib/expenses-context';
import { formatCurrency, getMonthLabel } from '@/lib/utils';

function EmptyState() {
  return (
    <div className="flex items-center justify-center h-[300px]">
      <p className="text-[#a3a3a3]">No spending data yet</p>
    </div>
  );
}

function PieTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#262626] border border-[#333] rounded-lg px-3 py-2 text-sm">
      <p className="text-[#a3a3a3]">{payload[0].name}</p>
      <p className="text-[#fafafa] font-medium">{formatCurrency(payload[0].value)}</p>
    </div>
  );
}

function BarTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#262626] border border-[#333] rounded-lg px-3 py-2 text-sm">
      <p className="text-[#a3a3a3]">{label}</p>
      <p className="text-[#fafafa] font-medium">{formatCurrency(payload[0].value)}</p>
    </div>
  );
}

export function CategoryPieChart({
  data,
}: {
  data: { category: Category; amount: number }[];
}) {
  const { getCategoryColor } = useExpenses();
  const hasData = data.length > 0 && data.some((d) => d.amount > 0);

  if (!hasData) {
    return <EmptyState />;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={data} dataKey="amount" nameKey="category">
          {data.map((entry) => (
            <Cell
              key={entry.category}
              fill={getCategoryColor(entry.category)}
            />
          ))}
        </Pie>
        <Tooltip content={<PieTooltip />} />
        <Legend verticalAlign="bottom" />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function MonthlyBarChart({
  data,
}: {
  data: { month: string; amount: number }[];
}) {
  const hasData = data.length > 0 && data.some((d) => d.amount > 0);

  if (!hasData) {
    return <EmptyState />;
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
        <XAxis
          dataKey="month"
          tick={{ fill: '#a3a3a3' }}
          tickFormatter={getMonthLabel}
        />
        <YAxis
          tick={{ fill: '#a3a3a3' }}
          tickFormatter={(value) => `$${(value / 100).toFixed(0)}`}
        />
        <Tooltip content={<BarTooltip />} />
        <Bar dataKey="amount" fill="#14b8a6" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
