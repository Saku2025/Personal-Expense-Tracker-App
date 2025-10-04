// src/app/page.tsx
'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import * as api from '@/lib/api';
import ExpenseList from '@/components/ExpenseList';
import ExpenseForm from '@/components/ExpenseForm';
import { Expense, NewExpense, UpdateExpense } from '@/types';
import { PlusCircle } from 'lucide-react'; // Import PlusCircle icon

export default function HomePage() {
  const queryClient = useQueryClient();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  // Fetching expenses
  const { data: expenses = [], isLoading, isError } = useQuery('expenses', api.getExpenses);

  // Mutation for adding an expense
  const addMutation = useMutation(api.addExpense, {
    onSuccess: () => {
      queryClient.invalidateQueries('expenses'); // Refetch expenses after success
      setIsFormOpen(false);
    },
    onError: (error) => {
      console.error("Error adding expense:", error);
      alert('Failed to add expense. Please try again.');
    }
  });

  // Mutation for updating an expense
  const updateMutation = useMutation(({ id, data }: { id: number; data: UpdateExpense }) => api.updateExpense(id, data), {
    onSuccess: () => {
      queryClient.invalidateQueries('expenses');
      setIsFormOpen(false);
      setEditingExpense(null);
    },
    onError: (error) => {
      console.error("Error updating expense:", error);
      alert('Failed to update expense. Please try again.');
    }
  });

  // Mutation for deleting an expense
  const deleteMutation = useMutation(api.deleteExpense, {
    onSuccess: () => {
      queryClient.invalidateQueries('expenses');
    },
    onError: (error) => {
      console.error("Error deleting expense:", error);
      alert('Failed to delete expense. Please try again.');
    }
  });

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setIsFormOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleFormSubmit = (data: NewExpense | UpdateExpense) => {
    if (editingExpense) {
      updateMutation.mutate({ id: editingExpense.id, data });
    } else {
      addMutation.mutate(data as NewExpense);
    }
  };

  const handleCancelForm = () => {
    setIsFormOpen(false);
    setEditingExpense(null);
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 p-4">
      <header className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-1">Personal Expense Tracker</h1>
            <p className="text-gray-600 text-lg">Keep track of your spending effortlessly.</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-medium text-gray-700">Total Spent:</p>
            <p className="text-4xl font-bold text-indigo-700">${totalExpenses.toFixed(2)}</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto">
        {/* Add/Edit Expense Section */}
        <section className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">
              {editingExpense ? 'Edit Expense' : 'Add New Expense'}
            </h2>
            <button
              onClick={() => {
                setEditingExpense(null);
                setIsFormOpen(!isFormOpen); // Toggle form visibility
              }}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-200 flex items-center space-x-2"
            >
              <PlusCircle size={20} />
              <span>{isFormOpen && !editingExpense ? 'Close Form' : 'Add Expense'}</span>
            </button>
          </div>

          {isFormOpen && (
            <div className="mt-4 transition-all duration-300 ease-in-out">
              <ExpenseForm
                onSubmit={handleFormSubmit}
                initialData={editingExpense ? { ...editingExpense, date: editingExpense.date.split('T')[0] } : undefined}
                onCancel={handleCancelForm}
              />
            </div>
          )}
        </section>

        {/* Expense List Section */}
        <section className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Expenses</h2>
          {isLoading && <p className="text-center text-gray-600 py-8">Loading expenses...</p>}
          {isError && <p className="text-center text-red-500 py-8">Error fetching expenses. Make sure the backend is running.</p>}
          {!isLoading && !isError && <ExpenseList expenses={expenses} onEdit={handleEdit} onDelete={handleDelete} />}
        </section>
      </main>
    </div>
  );
}