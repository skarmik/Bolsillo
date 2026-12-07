"use client";

import { Icon } from "@/components/Icons";
import { formatMoney, formatPercent, moneyParts } from "@/lib/format";
import type { WalletMetrics } from "@/lib/types";

type BalanceCardProps = {
  budget: number;
  metrics: WalletMetrics;
  onEditBudget: () => void;
};

export function BalanceCard({ budget, metrics, onEditBudget }: BalanceCardProps) {
  const balance = moneyParts(metrics.balance);
  const usage = Math.max(metrics.budgetUsage, 0);
  const width = Math.min(usage, 100);
  const remaining = metrics.remaining;
  const tone = metrics.budgetLevel;

  return (
    <section
      className="summary"
      aria-label="Resumen de saldo"
      data-tone={tone}
      data-negative={metrics.balance < 0}
    >
      <div className="summary-head">
        <div className="summary-amount-wrap">
          <p className="summary-label">Saldo disponible</p>
          <h1 className="summary-amount" id="balance-title">
            <span className="summary-symbol">
              {balance.sign}
              {balance.symbol}
            </span>
            {balance.whole}
            <span className="summary-cents">.{balance.cents}</span>
          </h1>
        </div>
        <button
          type="button"
          className="summary-edit"
          onClick={onEditBudget}
          aria-label="Ajustar presupuesto"
        >
          <Icon name="pencil" size={14} />
          <span>Ajustar</span>
        </button>
      </div>

      <div className="summary-stats">
        <div className="summary-stat">
          <span>Ingresos</span>
          <strong className="is-income">
            {metrics.income > 0 ? "+" : ""}
            {formatMoney(metrics.income)}
          </strong>
        </div>
        <div className="summary-stat">
          <span>Egresos</span>
          <strong className="is-expense">
            {metrics.expenses > 0 ? "-" : ""}
            {formatMoney(metrics.expenses)}
          </strong>
        </div>
        <div className="summary-stat">
          <span>Presupuesto</span>
          <strong>{formatMoney(budget)}</strong>
        </div>
      </div>

      <div className="budget">
        <div className="budget-head">
          <span>Presupuesto usado</span>
          <span className={`budget-percent budget-percent--${tone}`}>{formatPercent(usage)}</span>
        </div>
        <div
          className="budget-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(width)}
          aria-valuetext={`${formatPercent(usage)} del presupuesto consumido`}
        >
          <div className="budget-fill" style={{ width: `${width}%` }} />
        </div>
        <p className="budget-foot">
          {remaining >= 0 ? (
            <>
              Te quedan <strong>{formatMoney(remaining)}</strong> del presupuesto.
            </>
          ) : (
            <>
              Excedido por <strong>{formatMoney(Math.abs(remaining))}</strong>.
            </>
          )}
        </p>
      </div>
    </section>
  );
}
