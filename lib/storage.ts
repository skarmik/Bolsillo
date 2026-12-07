import { DEFAULT_BUDGET, type Movement, type NewMovement, type WalletData } from "./types";
import { getCategory } from "./categories";

const WALLET_KEY = "bolsillo.wallet.v1";
const ALERT_KEY = "bolsillo.budget-alert.v1";

export const EMPTY_WALLET: WalletData = {
  version: 1,
  budget: DEFAULT_BUDGET,
  movements: [],
};

export function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createMovement(input: NewMovement): Movement {
  return {
    id: createId(),
    concept: input.concept.trim().slice(0, 80),
    amount: Math.round(input.amount * 100) / 100,
    type: input.type,
    category: getCategory(input.category).id,
    createdAt: new Date().toISOString(),
  };
}

function sanitizeMovement(value: unknown): Movement | null {
  if (!value || typeof value !== "object") return null;
  const candidate = value as Record<string, unknown>;
  if (typeof candidate.id !== "string" || typeof candidate.concept !== "string") return null;
  if (typeof candidate.amount !== "number" || !Number.isFinite(candidate.amount)) return null;
  if (candidate.type !== "income" && candidate.type !== "expense") return null;
  if (typeof candidate.category !== "string") return null;
  if (typeof candidate.createdAt !== "string" || Number.isNaN(Date.parse(candidate.createdAt))) {
    return null;
  }

  return {
    id: candidate.id,
    concept: candidate.concept.slice(0, 80),
    amount: Math.max(0, candidate.amount),
    type: candidate.type,
    category: getCategory(candidate.category).id,
    createdAt: candidate.createdAt,
  };
}

export function loadWallet(): WalletData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(WALLET_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const budget =
      typeof parsed.budget === "number" && parsed.budget > 0 ? parsed.budget : DEFAULT_BUDGET;
    const movements = Array.isArray(parsed.movements)
      ? parsed.movements
          .map(sanitizeMovement)
          .filter((movement): movement is Movement => movement !== null)
      : [];
    return {
      version: 1,
      budget,
      movements,
    };
  } catch {
    return null;
  }
}

export function saveWallet(wallet: WalletData): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(WALLET_KEY, JSON.stringify(wallet));
  } catch {
    // Storage can be unavailable (private mode / quota). The app keeps working in memory.
  }
}

type AlertMemory = { level: 80 | 100 };

function readAlertMemory(): AlertMemory | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(ALERT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AlertMemory;
    return parsed.level === 80 || parsed.level === 100 ? parsed : null;
  } catch {
    return null;
  }
}

export function getBudgetLevel(expenses: number, budget: number): 0 | 80 | 100 {
  if (budget <= 0) return 0;
  const ratio = expenses / budget;
  if (ratio >= 1) return 100;
  if (ratio >= 0.8) return 80;
  return 0;
}

export function claimBudgetAlert(
  expenses: number,
  budget: number,
  { force = false }: { force?: boolean } = {},
): 0 | 80 | 100 {
  const level = getBudgetLevel(expenses, budget);
  const memory = readAlertMemory();

  if (level === 0) {
    if (memory) window.localStorage.removeItem(ALERT_KEY);
    return 0;
  }

  if (!force && memory && memory.level >= level) return 0;

  try {
    window.localStorage.setItem(ALERT_KEY, JSON.stringify({ level } satisfies AlertMemory));
  } catch {
    // If storage fails we still show the alert once for this session.
  }
  return level;
}

export function resetBudgetAlert(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(ALERT_KEY);
  } catch {
    // ignore
  }
}

export function resetBudgetAlertIfBelow(expenses: number, budget: number): void {
  if (getBudgetLevel(expenses, budget) === 0) resetBudgetAlert();
}
