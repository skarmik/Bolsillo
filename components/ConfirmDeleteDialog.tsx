"use client";

import { Icon } from "@/components/Icons";
import { Modal } from "@/components/Modal";
import { formatMoney } from "@/lib/format";
import type { Movement } from "@/lib/types";

type ConfirmDeleteDialogProps = {
  movement: Movement | null;
  onClose: () => void;
  onConfirm: (movement: Movement) => void;
};

export function ConfirmDeleteDialog({ movement, onClose, onConfirm }: ConfirmDeleteDialogProps) {
  return (
    <Modal
      open={Boolean(movement)}
      onClose={onClose}
      title="Eliminar movimiento"
      tone="danger"
      icon={<Icon name="trash" size={19} />}
      footer={
        <>
          <button type="button" className="button button--ghost" onClick={onClose}>
            Cancelar
          </button>
          <button
            type="button"
            className="button button--danger"
            onClick={() => {
              if (movement) onConfirm(movement);
            }}
          >
            Eliminar
          </button>
        </>
      }
    >
      {movement ? (
        <div className="confirm-summary">
          <div>
            <p className="confirm-concept">{movement.concept}</p>
            <p className="confirm-meta">
              {formatMoney(movement.amount)} · {movement.type === "income" ? "Ingreso" : "Gasto"}
            </p>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
