"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icons";
import { Modal } from "@/components/Modal";
import { formatMoney, parseAmount } from "@/lib/format";

type BudgetDialogProps = {
  open: boolean;
  budget: number;
  expenses: number;
  onClose: () => void;
  onSave: (budget: number) => void;
};

const PRESETS = [1000, 1500, 2000, 3000, 5000];

export function BudgetDialog({ open, budget, expenses, onClose, onSave }: BudgetDialogProps) {
  const [value, setValue] = useState(String(budget));
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setValue(String(budget));
      setError("");
    }
  }, [open, budget]);

  const parsed = parseAmount(value);
  const willExceed = Number.isFinite(parsed) && parsed > 0 && parsed < expenses;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setError("Escribe un presupuesto mayor a $0.00.");
      return;
    }
    if (parsed > 100_000_000) {
      setError("Ese monto es demasiado grande.");
      return;
    }
    onSave(Math.round(parsed * 100) / 100);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Presupuesto"
      icon={<Icon name="wallet" size={19} />}
      footer={
        <>
          <button type="button" className="button button--ghost" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" form="budget-form" className="button button--primary">
            Guardar
          </button>
        </>
      }
    >
      <form id="budget-form" onSubmit={submit} noValidate>
        <label className="field-label" htmlFor="budget-input">
          Límite mensual
        </label>
        <div className={`amount-field amount-field--modal${error ? " has-error" : ""}`}>
          <span className="amount-symbol" aria-hidden="true">
            $
          </span>
          <input
            id="budget-input"
            className="amount-input amount-input--modal"
            value={value}
            onChange={(event) => {
              setValue(event.target.value.replace(/[^\d.,]/g, ""));
              setError("");
            }}
            inputMode="decimal"
            autoComplete="off"
            aria-describedby={error ? "budget-error" : "budget-help"}
            aria-invalid={Boolean(error)}
          />
          <span className="amount-suffix" aria-hidden="true">
            MXN
          </span>
        </div>
        {error ? (
          <p className="field-error" id="budget-error">
            <Icon name="alert" size={13} />
            {error}
          </p>
        ) : (
          <p className="field-help" id="budget-help">
            Gastos actuales: {formatMoney(expenses)}.
          </p>
        )}

        <div className="preset-row" aria-label="Presupuestos sugeridos">
          {PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              className={`preset${parsed === preset ? " preset--active" : ""}`}
              onClick={() => {
                setValue(String(preset));
                setError("");
              }}
            >
              ${preset.toLocaleString("es-MX")}
            </button>
          ))}
        </div>

        {willExceed ? (
          <div className="inline-warning">
            <Icon name="alert" size={16} />
            <p>El límite queda por debajo de tus gastos actuales.</p>
          </div>
        ) : null}
      </form>
    </Modal>
  );
}
