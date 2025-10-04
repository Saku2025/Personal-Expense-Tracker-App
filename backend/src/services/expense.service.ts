// src/services/expense.service.ts
import { PrismaClient } from '@prisma/client';
import { NewExpense, UpdateExpense } from '../types'; // We'll create this type file next

const prisma = new PrismaClient();

export const getAllExpenses = async () => {
  return prisma.expense.findMany({
    orderBy: {
      date: 'desc',
    },
  });
};

export const createExpense = async (expense: NewExpense) => {
  return prisma.expense.create({
    data: expense,
  });
};

export const updateExpenseById = async (id: number, expense: UpdateExpense) => {
  return prisma.expense.update({
    where: { id },
    data: expense,
  });
};

export const deleteExpenseById = async (id: number) => {
  return prisma.expense.delete({
    where: { id },
  });
};