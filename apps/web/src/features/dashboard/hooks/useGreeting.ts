import { useSyncExternalStore } from "react";

import { getGreeting } from "@/shared/utils/date";

/** Frecuencia con la que se revisa si cambió la parte del día. */
const REFRESH_INTERVAL_MS = 60_000;

/** Saludo usado en el prerender, donde la hora del visitante no se conoce. */
const SERVER_GREETING = "Hola";

function subscribe(onChange: () => void) {
  const intervalId = window.setInterval(onChange, REFRESH_INTERVAL_MS);
  return () => window.clearInterval(intervalId);
}

function getSnapshot() {
  return getGreeting(new Date());
}

function getServerSnapshot() {
  return SERVER_GREETING;
}

/**
 * Saludo según la hora actual. La hora solo se lee en el navegador: en el
 * prerender se usa un saludo neutro y, al hidratar, se reemplaza por el real.
 */
export function useGreeting() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
