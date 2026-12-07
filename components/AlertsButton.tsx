"use client";

import { Icon } from "@/components/Icons";
import { useNotificationPermission } from "@/hooks/useNotificationPermission";
import { formatMoney } from "@/lib/format";
import { maybeNotifyBudget, showNativeNotification } from "@/lib/notifications";
import { useToast } from "@/components/providers/ToastProvider";

export function AlertsButton({ expenses, budget }: { expenses: number; budget: number }) {
  const { permission, support, busy, request } = useNotificationPermission();
  const { pushToast } = useToast();

  const ratio = budget > 0 ? (expenses / budget) * 100 : 0;
  const granted = permission === "granted";
  const denied = permission === "denied";
  const unsupported = support === "unsupported" || permission === "unsupported";

  const label = granted
    ? "Alertas activas"
    : denied
      ? "Alertas bloqueadas"
      : unsupported
        ? "Sin alertas"
        : "Activar alertas";

  const handleClick = async () => {
    if (busy) return;

    if (granted) {
      pushToast({
        variant: "info",
        icon: "bell",
        title: "Las alertas ya están activas",
        description: "Te avisaremos cuando uses el 80% del presupuesto.",
      });
      return;
    }

    if (denied) {
      pushToast({
        variant: "warning",
        icon: "bellOff",
        title: "Las alertas están bloqueadas",
        description: "Habilítalas para este sitio desde los ajustes del navegador.",
      });
      return;
    }

    if (unsupported) {
      pushToast({
        variant: "warning",
        icon: "bellOff",
        title: "Este navegador no permite alertas",
        description: "Puedes seguir usando la app y ver el aviso dentro de Bolsillo.",
      });
      return;
    }

    const result = await request();
    if (result === "granted") {
      if (ratio >= 80) {
        await maybeNotifyBudget(expenses, budget, { force: true });
      } else {
        await showNativeNotification("Alertas activadas", {
          body: `Te avisaremos cuando llegues al 80% de tu presupuesto de ${formatMoney(budget)}.`,
          tag: "bolsillo-alertas",
        });
      }
      pushToast({
        variant: "success",
        icon: "bell",
        title: "Alertas activadas",
        description:
          ratio >= 80
            ? "Ya superaste el 80% del presupuesto. Te dejamos el aviso."
            : "Te avisaremos al llegar al 80% del presupuesto.",
      });
    } else if (result === "denied") {
      pushToast({
        variant: "warning",
        icon: "bellOff",
        title: "No se activaron las alertas",
        description: "La app sigue funcionando. Puedes intentarlo desde los ajustes del navegador.",
      });
    } else if (result === "default") {
      pushToast({
        variant: "warning",
        icon: "bellOff",
        title: "Las alertas no se activaron",
        description: "Inténtalo de nuevo o instala Bolsillo en tu pantalla de inicio.",
      });
    } else {
      pushToast({
        variant: "warning",
        icon: "bellOff",
        title: "Este navegador no permite alertas",
        description: "Tus movimientos se siguen guardando en este dispositivo.",
      });
    }
  };

  return (
    <button
      type="button"
      className={`header-button alerts-button${granted ? " is-active" : ""}${denied || unsupported ? " is-muted" : ""}`}
      onClick={handleClick}
      aria-label={label}
      title={label}
      aria-busy={busy}
    >
      <Icon name={denied || unsupported ? "bellOff" : "bell"} size={16} />
      <span className="header-button-label">{label}</span>
    </button>
  );
}
