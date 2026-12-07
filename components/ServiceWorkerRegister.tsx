"use client";

import { useEffect } from "react";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV !== "production") return;

    // Register as early as possible so notifications can use the worker on the
    // first budget alert instead of waiting for the `load` event.
    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch((error) => {
      console.warn("[bolsillo] No se pudo registrar el service worker", error);
    });
  }, []);

  return null;
}
