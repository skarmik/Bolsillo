"use client";

import { useState } from "react";
import { BalanceCard } from "@/components/BalanceCard";
import { BudgetDialog } from "@/components/BudgetDialog";
import { ConfirmDeleteDialog } from "@/components/ConfirmDeleteDialog";
import { Header } from "@/components/Header";
import { BrandMark, Icon } from "@/components/Icons";
import { TransactionForm } from "@/components/TransactionForm";
import { TransactionList } from "@/components/TransactionList";
import { useToast } from "@/components/providers/ToastProvider";
import { useWallet } from "@/components/providers/WalletProvider";
import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import { formatMoney } from "@/lib/format";
import { maybeNotifyBudget, notificationPermission, requestAlertsPermission } from "@/lib/notifications";
import { resetBudgetAlertIfBelow } from "@/lib/storage";
import type { Movement, NewMovement } from "@/lib/types";

export function WalletApp() {
  const { wallet, hydrated, metrics, addMovement, removeMovement, updateBudget } = useWallet();
  const { pushToast } = useToast();
  const online = useOnlineStatus();
  const [budgetOpen, setBudgetOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Movement | null>(null);

  if (!hydrated) return <BootSplash />;

  const handleAdd = (input: NewMovement) => {
    const movement = addMovement(input);
    const isExpense = movement.type === "expense";

    pushToast({
      variant: isExpense ? "expense" : "success",
      title: isExpense ? "Gasto registrado" : "Ingreso registrado",
      description: `${movement.concept} · ${isExpense ? "-" : "+"}${formatMoney(movement.amount)}`,
    });

    if (isExpense) {
      // The permission prompt needs a user gesture, and submitting the form is
      // one. Requesting it here means budget alerts work even if the header
      // button was never used; if it is already granted this is a no-op.
      const permission = notificationPermission();
      const ready =
        permission === "default" ? requestAlertsPermission() : Promise.resolve(permission);
      void ready.then(() => maybeNotifyBudget(metrics.expenses + movement.amount, wallet.budget));
    }
  };

  const handleDelete = (movement: Movement) => {
    removeMovement(movement.id);
    setDeleteTarget(null);
    const nextExpenses =
      movement.type === "expense"
        ? Math.max(0, metrics.expenses - movement.amount)
        : metrics.expenses;
    resetBudgetAlertIfBelow(nextExpenses, wallet.budget);
    pushToast({
      variant: "danger",
      title: "Movimiento eliminado",
      description: `${movement.concept} · ${formatMoney(movement.amount)}`,
    });
  };

  const handleBudgetSave = (budget: number) => {
    updateBudget(budget);
    setBudgetOpen(false);
    pushToast({
      variant: "success",
      title: "Presupuesto actualizado",
      description: `Nuevo límite: ${formatMoney(budget)} MXN.`,
    });

    if (metrics.expenses / budget < 0.8) {
      resetBudgetAlertIfBelow(metrics.expenses, budget);
    } else {
      void maybeNotifyBudget(metrics.expenses, budget);
    }
  };

  return (
    <div className="app">
      <Header budget={wallet.budget} expenses={metrics.expenses} />

      <main className="shell" id="inicio">
        {!online ? (
          <p className="offline-note" role="status">
            <Icon name="wifiOff" size={15} />
            Sin conexión. Los cambios se guardan en este dispositivo.
          </p>
        ) : null}

        <BalanceCard
          budget={wallet.budget}
          metrics={metrics}
          onEditBudget={() => setBudgetOpen(true)}
        />

        <div className="workspace">
          <div className="workspace-form">
            <TransactionForm onAdd={handleAdd} />
          </div>
          <div className="workspace-list">
            <TransactionList movements={wallet.movements} onDelete={setDeleteTarget} />
          </div>
        </div>
      </main>

      <BudgetDialog
        open={budgetOpen}
        budget={wallet.budget}
        expenses={metrics.expenses}
        onClose={() => setBudgetOpen(false)}
        onSave={handleBudgetSave}
      />
      <ConfirmDeleteDialog
        movement={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

function BootSplash() {
  return (
    <div className="boot-screen" role="status" aria-live="polite">
      <div className="boot-brand">
        <BrandMark size={38} />
        <p className="boot-name">Bolsillo</p>
        <span className="boot-loader" aria-hidden="true">
          <span />
        </span>
      </div>
    </div>
  );
}
