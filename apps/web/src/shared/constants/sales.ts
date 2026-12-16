import type { SaleStatus } from "@payme/contracts";

export const SALE_STATUS_LABELS: Record<SaleStatus, string> = {
  accepted: "Aceptada",
  denied: "Denegada",
  error: "Error",
};

/** Opciones del filtro de estado; `all` muestra todas las ventas. */
export const SALE_STATUS_OPTIONS = [
  { label: "Todos", value: "all" },
  { label: "Aceptadas", value: "accepted" },
  { label: "Denegadas", value: "denied" },
  { label: "Con error", value: "error" },
] as const;

export type SaleStatusFilter = (typeof SALE_STATUS_OPTIONS)[number]["value"];
