import type { SaleStatus } from "@payme/contracts";

export const SALE_STATUS_LABELS: Record<SaleStatus, string> = {
  pending: "Pendiente",
  accepted: "Aceptada",
  expired: "Expirada",
  error: "Error",
};

/** Opciones del filtro de estado; `all` muestra todas las ventas. */
export const SALE_STATUS_OPTIONS = [
  { label: "Todos", value: "all" },
  { label: "Pendientes", value: "pending" },
  { label: "Aceptadas", value: "accepted" },
  { label: "Expiradas", value: "expired" },
  { label: "Con error", value: "error" },
] as const;

export type SaleStatusFilter = (typeof SALE_STATUS_OPTIONS)[number]["value"];
