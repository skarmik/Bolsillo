"use client";

import { useEffect, useState } from "react";
import {
  notificationPermission,
  notificationSupport,
  requestAlertsPermission,
  type NotificationSupport,
} from "@/lib/notifications";

type PermissionState = NotificationPermission | "unsupported";

export function useNotificationPermission() {
  const [permission, setPermission] = useState<PermissionState>("default");
  const [support, setSupport] = useState<NotificationSupport>("unsupported");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    setPermission(notificationPermission());
    setSupport(notificationSupport());

    if ("permissions" in navigator) {
      navigator.permissions
        .query({ name: "notifications" as PermissionName })
        .then((status) => {
          if (cancelled) return;
          const update = () => setPermission(notificationPermission());
          status.addEventListener("change", update);
          cleanup = () => status.removeEventListener("change", update);
        })
        .catch(() => undefined);
    }

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  const request = async () => {
    setBusy(true);
    try {
      const result = await requestAlertsPermission();
      setPermission(result);
      setSupport(notificationSupport());
      return result;
    } finally {
      setBusy(false);
    }
  };

  return { permission, support, busy, request };
}
