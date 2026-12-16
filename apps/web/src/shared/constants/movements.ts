import type { PaymentMethod } from "@payme/contracts";

/** Etiquetas de los métodos de cobro. El QR es el medio, no un método. */
export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  transfer: "Transferencia",
  cash: "Efectivo",
  codi: "CoDi",
  terminal: "Terminal",
};

/** Filtro por estado del cobro; `all` muestra todos los movimientos. */
export const PAYMENT_STATUS_OPTIONS = [
  { label: "Todos los pagos realizados", value: "all" },
  { label: "Pagos aceptados", value: "accepted" },
  { label: "Pagos cancelados", value: "cancelled" },
] as const;

/**
 * Filtro por periodo. La primera opción equivale a no filtrar: sirve para
 * quitar el periodo elegido, no para pedir "una fecha".
 */
export const PERIOD_OPTIONS = [
  { label: "Todo el tiempo", value: "all" },
  { label: "Hoy", value: "today" },
  { label: "Últimos 7 días", value: "week" },
  { label: "Este mes", value: "month" },
  { label: "Este año", value: "year" },
] as const;

/** Filtro por método de cobro; la primera opción equivale a no filtrar. */
export const METHOD_OPTIONS = [
  { label: "Todos los métodos", value: "all" },
  { label: "Transferencia", value: "transfer" },
  { label: "Efectivo", value: "cash" },
  { label: "CoDi", value: "codi" },
  { label: "Terminal", value: "terminal" },
] as const;

export type MovementStatusFilter = (typeof PAYMENT_STATUS_OPTIONS)[number]["value"];
export type MovementPeriodFilter = (typeof PERIOD_OPTIONS)[number]["value"];
export type MovementMethodFilter = (typeof METHOD_OPTIONS)[number]["value"];
