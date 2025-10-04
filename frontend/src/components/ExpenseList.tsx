// src/components/ExpenseList.tsx
import { Expense } from '@/types';
import { format } from 'date-fns';
import { Trash2, Edit } from 'lucide-react';

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: number) => void;
}

export default function ExpenseList({ expenses, onEdit, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">
        <p className="text-lg mb-2">No expenses recorded yet.</p>
        <p>Click "Add Expense" to get started tracking your spending!</p>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {expenses.map((expense) => (
        <li
          key={expense.id}
          className="bg-white p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col sm:flex-row justify-between items-start sm:items-center border border-gray-200"
        >
          <div className="flex-grow mb-3 sm:mb-0">
            <p className="font-semibold text-lg text-gray-800">{expense.note}</p>
            <p className="text-sm text-gray-500 mt-0.5">
              {format(new Date(expense.date), 'EEEE, MMMM d, yyyy')}
            </p>
          </div>
          <div className="flex items-center space-x-4 sm:ml-4 w-full sm:w-auto justify-between">
            <p className="font-bold text-xl text-indigo-700 whitespace-nowrap">${expense.amount.toFixed(2)}</p>
            <div className="flex space-x-2">
              <button
                onClick={() => onEdit(expense)}
                className="p-2 rounded-full text-blue-500 hover:bg-blue-100 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150 ease-in-out"
                title="Edit Expense"
              >
                <Edit size={20} />
              </button>
              <button
                onClick={() => onDelete(expense.id)}
                className="p-2 rounded-full text-red-500 hover:bg-red-100 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition duration-150 ease-in-out"
                title="Delete Expense"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}