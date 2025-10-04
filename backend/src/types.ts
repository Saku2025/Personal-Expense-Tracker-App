// src/types.ts
export interface NewExpense {
  note: string;
  amount: number;
  date: string;
}

export type UpdateExpense = Partial<NewExpense>;