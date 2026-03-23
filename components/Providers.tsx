'use client';

import { ExpenseProvider } from '@/lib/expenses-context';

export default function Providers({ children }: { children: React.ReactNode }) {
  return <ExpenseProvider>{children}</ExpenseProvider>;
}
