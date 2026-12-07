"use client";

import { Icon } from "@/components/Icons";
import { getCategory } from "@/lib/categories";
import { formatMoney, formatTime } from "@/lib/format";
import type { Movement } from "@/lib/types";

export function MovementRow({
  movement,
  onDelete,
}: {
  movement: Movement;
  onDelete: (movement: Movement) => void;
}) {
  const category = getCategory(movement.category);
  const isIncome = movement.type === "income";

  return (
    <li className="movement">
      <span
        className="movement-icon"
        style={{ color: category.color, background: category.tint }}
        aria-hidden="true"
      >
        <Icon name={category.icon} size={18} />
      </span>
      <div className="movement-body">
        <p className="movement-concept" title={movement.concept}>
          {movement.concept}
        </p>
        <p className="movement-meta">
          <span>{category.label}</span>
          <span className="meta-dot" aria-hidden="true" />
          <time dateTime={movement.createdAt}>{formatTime(movement.createdAt)}</time>
        </p>
      </div>
      <span className={`movement-amount${isIncome ? " is-income" : ""}`}>
        {isIncome ? "+" : "-"}
        {formatMoney(movement.amount)}
      </span>
      <button
        type="button"
        className="movement-delete"
        onClick={() => onDelete(movement)}
        aria-label={`Eliminar ${movement.concept}`}
        title="Eliminar movimiento"
      >
        <Icon name="trash" size={15} />
      </button>
    </li>
  );
}
