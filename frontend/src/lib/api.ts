// src/lib/api.ts
import axios from 'axios';
import { Expense, NewExpense, UpdateExpense } from '@/types';

const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api', // This will be our backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- API Functions ---

export const getExpenses = async (): Promise<Expense[]> => {
  const response = await apiClient.get('/expenses');
  return response.data;
};

export const addExpense = async (expense: NewExpense): Promise<Expense> => {
  const response = await apiClient.post('/expenses', expense);
  return response.data;
};

export const updateExpense = async (id: number, expense: UpdateExpense): Promise<Expense> => {
  const response = await apiClient.put(`/expenses/${id}`, expense);
  return response.data;
};

export const deleteExpense = async (id: number): Promise<void> => {
  await apiClient.delete(`/expenses/${id}`);
};