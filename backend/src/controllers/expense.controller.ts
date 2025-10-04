// src/controllers/expense.controller.ts
import { Request, Response } from 'express';
import * as expenseService from '../services/expense.service';
import { z } from 'zod';

const createExpenseSchema = z.object({
  note: z.string().min(1),
  amount: z.number().positive(),
  date: z.string().datetime(),
});

const updateExpenseSchema = createExpenseSchema.partial();

export const getExpenses = async (req: Request, res: Response) => {
  try {
    const expenses = await expenseService.getAllExpenses();
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching expenses' });
  }
};

export const addExpense = async (req: Request, res: Response) => {
  try {
    const validatedData = createExpenseSchema.parse(req.body);
    const newExpense = await expenseService.createExpense(validatedData);
    res.status(201).json(newExpense);
  } catch (error) {
    res.status(400).json({ message: 'Invalid data', error });
  }
};

export const updateExpense = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const validatedData = updateExpenseSchema.parse(req.body);
    const updatedExpense = await expenseService.updateExpenseById(Number(id), validatedData);
    res.status(200).json(updatedExpense);
  } catch (error) {
    res.status(400).json({ message: 'Invalid data or ID', error });
  }
};

export const deleteExpense = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await expenseService.deleteExpenseById(Number(id));
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting expense' });
  }
};