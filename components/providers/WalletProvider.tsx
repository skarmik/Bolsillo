"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  categoriesFor,
  defaultCategoryFor,
  getCategory,
  isCategoryForType,
} from "@/lib/categories";
import { EMPTY_WALLET, loadWallet, saveWallet, createMovement } from "@/lib/storage";
import type { Movement, NewMovement, WalletData, WalletMetrics } from "@/lib/types";

type WalletContextValue = {
  wallet: WalletData;
  hydrated: boolean;
  metrics: WalletMetrics;
  addMovement: (input: NewMovement) => Movement;
  removeMovement: (id: string) => void;
  updateBudget: (budget: number) => void;
};

const WalletContext = createContext<WalletContextValue | null>(null);

function normalizedInput(input: NewMovement): NewMovement {
  const category = isCategoryForType(input.category, input.type)
    ? input.category
    : defaultCategoryFor(input.type);
  return {
    ...input,
    category,
    amount: Math.max(0, Math.round(input.amount * 100) / 100),
    concept: input.concept.trim().slice(0, 80),
  };
}

export function WalletProvider({ children }: { children: ReactNode }) {
  const [wallet, setWallet] = useState<WalletData>(EMPTY_WALLET);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = loadWallet();
    setWallet(stored ?? { ...EMPTY_WALLET, movements: [] });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveWallet(wallet);
  }, [wallet, hydrated]);

  const addMovement = useCallback((input: NewMovement) => {
    const movement = createMovement(normalizedInput(input));
    setWallet((previous) => ({
      ...previous,
      movements: [movement, ...previous.movements],
    }));
    return movement;
  }, []);

  const removeMovement = useCallback((id: string) => {
    setWallet((previous) => ({
      ...previous,
      movements: previous.movements.filter((movement) => movement.id !== id),
    }));
  }, []);

  const updateBudget = useCallback((budget: number) => {
    const safeBudget = Math.min(Math.max(Math.round(budget * 100) / 100, 1), 100_000_000);
    setWallet((previous) => ({ ...previous, budget: safeBudget }));
  }, []);

  const metrics = useMemo<WalletMetrics>(() => {
    let income = 0;
    let expenses = 0;

    for (const movement of wallet.movements) {
      if (movement.type === "income") income += movement.amount;
      else expenses += movement.amount;
    }

    const budget = wallet.budget > 0 ? wallet.budget : 1;
    const budgetUsage = (expenses / budget) * 100;

    return {
      income,
      expenses,
      balance: wallet.budget + income - expenses,
      remaining: wallet.budget - expenses,
      budgetUsage,
      budgetLevel: budgetUsage >= 100 ? "over" : budgetUsage >= 80 ? "warning" : "calm",
    };
  }, [wallet.budget, wallet.movements]);

  const value = useMemo<WalletContextValue>(
    () => ({
      wallet,
      hydrated,
      metrics,
      addMovement,
      removeMovement,
      updateBudget,
    }),
    [wallet, hydrated, metrics, addMovement, removeMovement, updateBudget],
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet(): WalletContextValue {
  const context = useContext(WalletContext);
  if (!context) throw new Error("useWallet debe usarse dentro de WalletProvider");
  return context;
}

export function movementCategoryName(movement: Movement): string {
  return getCategory(movement.category).label;
}

export function categoryOptionsFor(type: Movement["type"]) {
  return categoriesFor(type);
}
