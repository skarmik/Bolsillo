import { formatMoney } from "./format";
import {
  getBudgetLevel,
  getClaimedAlertLevel,
  persistBudgetAlert,
  resetBudgetAlertIfBelow,
} from "./storage";

export type NotificationSupport = "supported" | "unsupported";

export function notificationSupport(): NotificationSupport {
  if (typeof window === "undefined") return "unsupported";
  return "Notification" in window && "serviceWorker" in navigator ? "supported" : "unsupported";
}

export function notificationPermission(): NotificationPermission | "unsupported" {
  const support = notificationSupport();
  if (support === "unsupported") return "unsupported";
  return Notification.permission;
}

export async function requestAlertsPermission(): Promise<NotificationPermission | "unsupported"> {
  if (notificationSupport() === "unsupported") return "unsupported";
  if (Notification.permission !== "default") return Notification.permission;
  try {
    return await Notification.requestPermission();
  } catch {
    return Notification.permission;
  }
}

type NativeNotificationOptions = {
  body: string;
  tag?: string;
  renotify?: boolean;
  data?: { url?: string };
};

async function serviceWorkerRegistration(): Promise<ServiceWorkerRegistration | null> {
  if (!("serviceWorker" in navigator)) return null;
  try {
    const existing = await navigator.serviceWorker.getRegistration();
    if (existing?.active) return existing;
  } catch {
    // Ignore and fall through to `ready`.
  }
  try {
    return await Promise.race([
      navigator.serviceWorker.ready,
      new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 3000)),
    ]);
  } catch {
    return null;
  }
}

export async function showNativeNotification(
  title: string,
  options: NativeNotificationOptions,
): Promise<boolean> {
  if (notificationPermission() !== "granted") return false;

  const notificationOptions: NotificationOptions & { renotify?: boolean } = {
    body: options.body,
    icon: "/icons/icon-192.png",
    badge: "/icons/badge-96.png",
    tag: options.tag ?? "bolsillo",
    renotify: options.renotify ?? false,
    data: options.data ?? { url: "/" },
    lang: "es-MX",
  };

  try {
    const registration = await serviceWorkerRegistration();
    if (registration) {
      await registration.showNotification(title, notificationOptions);
      return true;
    }
    const fallback = new Notification(title, notificationOptions);
    fallback.onclick = () => {
      window.focus();
      fallback.close();
    };
    return true;
  } catch {
    return false;
  }
}

export type BudgetNotifyResult = "shown" | "skipped" | "unsupported" | "denied";

export async function maybeNotifyBudget(
  expenses: number,
  budget: number,
  { force = false }: { force?: boolean } = {},
): Promise<BudgetNotifyResult> {
  const permission = notificationPermission();
  if (permission === "unsupported") return "unsupported";
  if (permission !== "granted") return "denied";

  const level = getBudgetLevel(expenses, budget);
  if (level === 0) {
    resetBudgetAlertIfBelow(expenses, budget);
    return "skipped";
  }

  const claimed = getClaimedAlertLevel();
  if (!force && claimed >= level) return "skipped";

  const percentage = Math.round((expenses / budget) * 100);
  const isOver = level === 100;

  const title = isOver ? "Presupuesto superado" : "Vas al 80% de tu presupuesto";
  const body = isOver
    ? `Llevas ${formatMoney(expenses)} en gastos, ${formatMoney(expenses - budget)} por encima de tu límite de ${formatMoney(budget)}.`
    : `Has usado el ${percentage}% de tu presupuesto: ${formatMoney(expenses)} de ${formatMoney(budget)}. Ve con calma.`;

  const shown = await showNativeNotification(title, {
    body,
    tag: "bolsillo-presupuesto",
    renotify: true,
  });

  // Only remember the alert once it actually reached the system, so a failed
  // attempt can be retried on the next movement instead of being lost forever.
  if (shown) persistBudgetAlert(level);

  return shown ? "shown" : "skipped";
}
