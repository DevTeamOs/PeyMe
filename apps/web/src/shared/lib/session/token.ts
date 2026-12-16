"use client";

import { useSyncExternalStore } from "react";

/*
 * El token vive en el navegador porque el API usa Bearer. Antes de producción
 * conviene pasarlo a una cookie httpOnly, que JavaScript no puede leer.
 */
const TOKEN_KEY = "payme.session.token";

const listeners = new Set<() => void>();

/** Respaldo si el navegador bloquea el almacenamiento. */
let memoryToken: string | null = null;

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function removeStoredToken() {
  memoryToken = null;

  try {
    window.localStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    // Sin almacenamiento disponible solo existe la copia en memoria.
  }
}

export function getSessionToken(): string | null {
  try {
    return (
      window.sessionStorage.getItem(TOKEN_KEY) ??
      window.localStorage.getItem(TOKEN_KEY) ??
      memoryToken
    );
  } catch {
    return memoryToken;
  }
}

/** Con `remember` la sesión sobrevive al cerrar el navegador. */
export function saveSessionToken(token: string, remember: boolean) {
  removeStoredToken();

  try {
    const storage = remember ? window.localStorage : window.sessionStorage;
    storage.setItem(TOKEN_KEY, token);
  } catch {
    memoryToken = token;
  }

  notify();
}

export function clearSessionToken() {
  removeStoredToken();
  notify();
}

function getServerSnapshot(): undefined {
  return undefined;
}

/**
 * Token actual. `undefined` significa que aún no se sabe (servidor e
 * hidratación) y `null` que no hay sesión.
 */
export function useSessionToken(): string | null | undefined {
  return useSyncExternalStore<string | null | undefined>(
    subscribe,
    getSessionToken,
    getServerSnapshot,
  );
}
