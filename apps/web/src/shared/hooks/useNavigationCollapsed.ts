"use client";

import { useCallback, useSyncExternalStore } from "react";

const NAVIGATION_COLLAPSED_KEY = "payme.navigation.collapsed";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getSnapshot(): boolean {
  try {
    return window.localStorage.getItem(NAVIGATION_COLLAPSED_KEY) === "true";
  } catch {
    return false;
  }
}

/**
 * En el servidor la navegación siempre es expandida: la preferencia guardada
 * en el navegador se aplica después de la hidratación.
 */
function getServerSnapshot(): boolean {
  return false;
}

function persist(collapsed: boolean) {
  try {
    window.localStorage.setItem(NAVIGATION_COLLAPSED_KEY, String(collapsed));
  } catch {
    // La preferencia es una mejora: si no se puede guardar, igual se contrae.
  }

  for (const listener of listeners) {
    listener();
  }
}

/**
 * Controla si la navegación principal está contraída y recuerda la preferencia
 * entre visitas y entre pestañas.
 */
export function useNavigationCollapsed() {
  const collapsed = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const toggle = useCallback(() => {
    persist(!getSnapshot());
  }, []);

  return { collapsed, toggle };
}
