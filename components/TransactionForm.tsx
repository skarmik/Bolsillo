"use client";

import { useId, useRef, useState } from "react";
import { Icon } from "@/components/Icons";
import { categoriesFor, defaultCategoryFor } from "@/lib/categories";
import { parseAmount } from "@/lib/format";
import type { MovementType, NewMovement } from "@/lib/types";

type TransactionFormProps = {
  onAdd: (movement: NewMovement) => void;
};

type Errors = {
  amount?: string;
  concept?: string;
};

export function TransactionForm({ onAdd }: TransactionFormProps) {
  const [type, setType] = useState<MovementType>("expense");
  const [amount, setAmount] = useState("");
  const [concept, setConcept] = useState("");
  const [category, setCategory] = useState(defaultCategoryFor("expense"));
  const [errors, setErrors] = useState<Errors>({});
  const amountRef = useRef<HTMLInputElement>(null);
  const conceptRef = useRef<HTMLInputElement>(null);
  const formId = useId();
  const categories = categoriesFor(type);

  const changeType = (next: MovementType) => {
    setType(next);
    setCategory(defaultCategoryFor(next));
    setErrors({});
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = parseAmount(amount);
    const nextErrors: Errors = {};

    if (!Number.isFinite(parsed) || parsed <= 0) {
      nextErrors.amount = "Escribe un monto mayor a $0.00.";
    } else if (parsed > 100_000_000) {
      nextErrors.amount = "Ese monto es demasiado grande.";
    }

    const cleanConcept = concept.trim();
    if (!cleanConcept) {
      nextErrors.concept = "Escribe un concepto.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      window.requestAnimationFrame(() => {
        if (nextErrors.amount) amountRef.current?.focus();
        else if (nextErrors.concept) conceptRef.current?.focus();
      });
      return;
    }

    onAdd({
      amount: parsed,
      concept: cleanConcept,
      type,
      category,
    });

    setAmount("");
    setConcept("");
    setErrors({});
    window.requestAnimationFrame(() => amountRef.current?.focus());
  };

  return (
    <section className="card form-card" id="nuevo-movimiento" aria-labelledby={`${formId}-title`}>
      <h2 className="card-title" id={`${formId}-title`}>
        Nuevo movimiento
      </h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="type-switch" role="group" aria-label="Tipo de movimiento">
          <button
            type="button"
            className={`type-option type-option--expense${type === "expense" ? " is-active" : ""}`}
            aria-pressed={type === "expense"}
            onClick={() => changeType("expense")}
          >
            <Icon name="arrowDownLeft" size={15} />
            Gasto
          </button>
          <button
            type="button"
            className={`type-option type-option--income${type === "income" ? " is-active" : ""}`}
            aria-pressed={type === "income"}
            onClick={() => changeType("income")}
          >
            <Icon name="arrowUpRight" size={15} />
            Ingreso
          </button>
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${formId}-amount`}>
            Monto
          </label>
          <div className={`amount-field${errors.amount ? " has-error" : ""}`}>
            <span className="amount-symbol" aria-hidden="true">
              $
            </span>
            <input
              ref={amountRef}
              id={`${formId}-amount`}
              className="amount-input"
              value={amount}
              onChange={(event) => {
                setAmount(event.target.value.replace(/[^\d.,]/g, ""));
                if (errors.amount) setErrors((current) => ({ ...current, amount: undefined }));
              }}
              placeholder="0.00"
              inputMode="decimal"
              autoComplete="off"
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? `${formId}-amount-error` : undefined}
            />
            <span className="amount-suffix" aria-hidden="true">
              MXN
            </span>
          </div>
          {errors.amount ? (
            <p className="field-error" id={`${formId}-amount-error`}>
              <Icon name="alert" size={12} />
              {errors.amount}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label className="field-label" htmlFor={`${formId}-concept`}>
            Concepto
          </label>
          <div className={`text-field${errors.concept ? " has-error" : ""}`}>
            <input
              id={`${formId}-concept`}
              ref={conceptRef}
              className="text-input"
              value={concept}
              onChange={(event) => {
                setConcept(event.target.value);
                if (errors.concept) setErrors((current) => ({ ...current, concept: undefined }));
              }}
              placeholder={type === "expense" ? "Ej. Café" : "Ej. Nómina"}
              maxLength={80}
              autoComplete="off"
              aria-invalid={Boolean(errors.concept)}
              aria-describedby={errors.concept ? `${formId}-concept-error` : undefined}
            />
            <span className="char-count" aria-hidden="true">
              {concept.length > 0 ? `${concept.length}/80` : ""}
            </span>
          </div>
          {errors.concept ? (
            <p className="field-error" id={`${formId}-concept-error`}>
              <Icon name="alert" size={12} />
              {errors.concept}
            </p>
          ) : null}
        </div>

        <div className="field">
          <span className="field-label" id={`${formId}-category-label`}>
            Categoría
          </span>
          <div className="category-grid" role="group" aria-labelledby={`${formId}-category-label`}>
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`category-option${category === item.id ? " is-active" : ""}`}
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
                title={item.label}
                style={
                  {
                    "--category-color": item.color,
                    "--category-tint": item.tint,
                  } as React.CSSProperties
                }
              >
                <span className="category-option-icon">
                  <Icon name={item.icon} size={17} />
                </span>
                <span className="category-option-label">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <button type="submit" className="submit-button">
          {type === "expense" ? "Guardar gasto" : "Guardar ingreso"}
        </button>
      </form>
    </section>
  );
}
