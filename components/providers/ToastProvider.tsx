"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Icon, type IconName } from "@/components/Icons";

export type ToastVariant = "success" | "expense" | "danger" | "warning" | "info";

type ToastInput = {
  title: string;
  description?: string;
  variant?: ToastVariant;
  icon?: IconName;
  duration?: number;
};

type ToastItem = ToastInput & {
  id: number;
  variant: ToastVariant;
};

type ToastContextValue = {
  pushToast: (toast: ToastInput) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

const variantIcons: Record<ToastVariant, IconName> = {
  success: "check",
  expense: "arrowDownLeft",
  danger: "trash",
  warning: "alert",
  info: "info",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const pushToast = useCallback((toast: ToastInput) => {
    const item: ToastItem = {
      variant: "info",
      ...toast,
      id: nextId.current++,
    };
    setToasts((current) => [...current.slice(-2), item]);
  }, []);

  return (
    <ToastContext.Provider value={{ pushToast }}>
      {children}
      <div className="toast-viewport" aria-live="polite" aria-label="Notificaciones">
        {toasts.map((toast) => (
          <ToastCard key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastCard({ toast, onDismiss }: { toast: ToastItem; onDismiss: (id: number) => void }) {
  const [closing, setClosing] = useState(false);
  const duration = toast.duration ?? 3000;

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setClosing(true), Math.max(duration - 380, 0));
    const removeTimer = window.setTimeout(() => onDismiss(toast.id), duration);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [duration, onDismiss, toast.id]);

  return (
    <div
      className={`toast toast--${toast.variant}${closing ? " toast--closing" : ""}`}
      role="status"
    >
      <span className="toast-icon" aria-hidden="true">
        <Icon name={toast.icon ?? variantIcons[toast.variant]} size={18} />
      </span>
      <div className="toast-copy">
        <p className="toast-title">{toast.title}</p>
        {toast.description ? <p className="toast-description">{toast.description}</p> : null}
      </div>
      <button
        type="button"
        className="toast-close"
        onClick={() => onDismiss(toast.id)}
        aria-label="Cerrar notificación"
      >
        <Icon name="close" size={14} />
      </button>
    </div>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast debe usarse dentro de ToastProvider");
  return context;
}
