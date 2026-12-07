export type MovementType = "income" | "expense";

export type Movement = {
  id: string;
  concept: string;
  amount: number;
  type: MovementType;
  category: string;
  createdAt: string;
};

export type WalletData = {
  version: 1;
  budget: number;
  movements: Movement[];
};

export type NewMovement = {
  concept: string;
  amount: number;
  type: MovementType;
  category: string;
};

export type WalletMetrics = {
  income: number;
  expenses: number;
  balance: number;
  remaining: number;
  budgetUsage: number;
  budgetLevel: "calm" | "warning" | "over";
};

export const DEFAULT_BUDGET = 2000;
