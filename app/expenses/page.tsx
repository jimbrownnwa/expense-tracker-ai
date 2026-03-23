'use client';

import { useState } from 'react';
import { useExpenses } from '@/lib/expenses-context';
import { Expense, ExpenseFilters } from '@/lib/types';
import FilterBar from '@/components/FilterBar';
import ExportButton from '@/components/ExportButton';
import { ExpenseTable } from '@/components/ExpenseTable';
import { ExpenseCards } from '@/components/ExpenseCards';
import ExpenseModal from '@/components/ExpenseModal';
import ConfirmDialog from '@/components/ConfirmDialog';

export default function ExpensesPage() {
  const [filters, setFilters] = useState<ExpenseFilters>({
    search: '',
    category: 'All',
    startDate: '',
    endDate: '',
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Expense | null>(null);

  const { addExpense, updateExpense, deleteExpense, getFilteredExpenses } = useExpenses();
  const filteredExpenses = getFilteredExpenses(filters);

  function handleAdd() {
    setEditingExpense(null);
    setModalOpen(true);
  }

  function handleEdit(expense: Expense) {
    setEditingExpense(expense);
    setModalOpen(true);
  }

  function handleModalClose() {
    setModalOpen(false);
    setEditingExpense(null);
  }

  function handleSave(data: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) {
    if (editingExpense) {
      updateExpense(editingExpense.id, data);
    } else {
      addExpense(data);
    }
  }

  function handleDeleteClick(expense: Expense) {
    setDeleteTarget(expense);
  }

  function handleDeleteConfirm() {
    if (deleteTarget) {
      deleteExpense(deleteTarget.id);
      setDeleteTarget(null);
    }
  }

  return (
    <div>
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold">Expenses</h1>
          <span className="text-sm text-[#a3a3a3] bg-[#262626] px-2 py-0.5 rounded-full ml-2">
            {filteredExpenses.length}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <ExportButton expenses={filteredExpenses} />
          <button
            onClick={handleAdd}
            className="bg-[#14b8a6] hover:bg-[#0d9488] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Expense
          </button>
        </div>
      </div>

      {/* Filter bar */}
      <div className="mt-6">
        <FilterBar filters={filters} onFiltersChange={setFilters} />
      </div>

      {/* Expense list */}
      <div className="mt-6">
        <ExpenseTable expenses={filteredExpenses} onEdit={handleEdit} onDelete={handleDeleteClick} />
        <ExpenseCards expenses={filteredExpenses} onEdit={handleEdit} onDelete={handleDeleteClick} />
      </div>

      {/* Add/Edit modal */}
      <ExpenseModal
        open={modalOpen}
        onClose={handleModalClose}
        expense={editingExpense || undefined}
        onSave={handleSave}
      />

      {/* Delete confirmation dialog */}
      <ConfirmDialog
        open={deleteTarget !== null}
        title="Delete Expense"
        message="Are you sure you want to delete this expense? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
        confirmLabel="Delete"
        variant="danger"
      />
    </div>
  );
}
