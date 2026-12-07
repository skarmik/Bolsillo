"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Icon } from "@/components/Icons";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  tone?: "default" | "danger";
};

export function Modal({
  open,
  onClose,
  title,
  icon,
  children,
  footer,
  tone = "default",
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add("modal-open");
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    return () => {
      document.documentElement.classList.remove("modal-open");
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={`modal modal--${tone}`}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      onClose={() => {
        document.documentElement.classList.remove("modal-open");
        if (open) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-head">
          {icon ? <span className={`modal-icon modal-icon--${tone}`}>{icon}</span> : null}
          <div className="modal-heading">
            <h2 id={titleId} className="modal-title">
              {title}
            </h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Cerrar">
            <Icon name="close" size={17} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer ? <div className="modal-footer">{footer}</div> : null}
      </div>
    </dialog>
  );
}
