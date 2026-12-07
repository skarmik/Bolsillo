const numberFormatter = new Intl.NumberFormat("es-MX", {
  maximumFractionDigits: 0,
});

export type MoneyParts = {
  sign: string;
  symbol: string;
  whole: string;
  cents: string;
};

export function moneyParts(value: number): MoneyParts {
  const safe = Math.round((Number.isFinite(value) ? value : 0) * 100) / 100;
  const absolute = Math.abs(safe);
  const [whole, cents] = absolute.toFixed(2).split(".");
  return {
    sign: safe < 0 ? "-" : "",
    symbol: "$",
    whole: numberFormatter.format(Number(whole)),
    cents,
  };
}

export function formatMoney(value: number): string {
  const parts = moneyParts(value);
  return `${parts.sign}${parts.symbol}${parts.whole}.${parts.cents}`;
}

export function parseAmount(raw: string): number {
  const normalized = raw.replace(/\s/g, "").replace(",", ".");
  if (!normalized) return Number.NaN;
  if (!/^\d*(\.\d*)?$/.test(normalized)) return Number.NaN;
  const value = Number(normalized);
  if (!Number.isFinite(value)) return Number.NaN;
  return Math.round(value * 100) / 100;
}

export function clampPercentage(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(Math.max(value, 0), 100);
}

export function formatPercent(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return "0%";
  if (value < 1) return "<1%";
  return `${Math.round(value)}%`;
}

export function normalizeText(value: string): string {
  return value
    .toLocaleLowerCase("es-MX")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function localDateKey(iso: string): string {
  const date = new Date(iso);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function formatDayLabel(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diff = Math.round((start.getTime() - target.getTime()) / 86_400_000);

  if (diff === 0) return "Hoy";
  if (diff === 1) return "Ayer";

  const label = new Intl.DateTimeFormat("es-MX",
    diff > 1 && diff < 7
      ? { weekday: "long", day: "numeric", month: "short" }
      : {
          day: "numeric",
          month: "short",
          year: date.getFullYear() === now.getFullYear() ? undefined : "numeric",
        },
  ).format(date);

  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(iso));
}

export function formatLongDate(date = new Date()): string {
  const label = new Intl.DateTimeFormat("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
  return label.charAt(0).toUpperCase() + label.slice(1);
}
