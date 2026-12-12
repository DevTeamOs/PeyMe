import type { Sale, SaleStatus } from "../types/sale";

export const SALE_STATUS_LABELS: Record<SaleStatus, string> = {
  accepted: "Aceptada",
  denied: "Denegada",
  error: "Error",
};

/** Opciones del filtro de estado; `all` muestra todas las ventas. */
export const STATUS_FILTER_OPTIONS = [
  { label: "Todos", value: "all" },
  { label: "Aceptadas", value: "accepted" },
  { label: "Denegadas", value: "denied" },
  { label: "Con error", value: "error" },
] as const;

/** Ventas de ejemplo mientras el backend de pagos no esté conectado. */
export const SALES: readonly Sale[] = [
  {
    codiCode: "HLA8G4L1B9ZX4",
    createdAt: "2026-07-12T18:12:00.000Z",
    id: "#DD945252",
    items: [
      { id: "cafe", name: "Café americano", quantity: 2, unitPrice: 16.99 },
      { id: "sandwich", name: "Sandwich de pavo", quantity: 1, unitPrice: 19.49 },
      { id: "pay", name: "Pay de queso", quantity: 1, unitPrice: 38.98 },
      { id: "agua", name: "Agua mineral", quantity: 1, unitPrice: 16.99 },
    ],
    status: "accepted",
  },
  {
    codiCode: "QRT3M8N2LK7DV",
    createdAt: "2026-07-12T18:12:00.000Z",
    id: "#DD945183",
    items: [
      { id: "latte", name: "Latte grande", quantity: 1, unitPrice: 42.0 },
      { id: "croissant", name: "Croissant", quantity: 2, unitPrice: 28.5 },
      { id: "jugo", name: "Jugo verde", quantity: 1, unitPrice: 35.0 },
    ],
    status: "denied",
  },
  {
    codiCode: "BXP6W9J4HF2RN",
    createdAt: "2026-07-12T17:48:00.000Z",
    id: "#DD944917",
    items: [
      { id: "bagel", name: "Bagel con queso", quantity: 1, unitPrice: 46.0 },
      { id: "te", name: "Té chai", quantity: 2, unitPrice: 32.0 },
      { id: "brownie", name: "Brownie", quantity: 1, unitPrice: 29.9 },
    ],
    status: "error",
  },
  {
    codiCode: "MZN8C3T7KV5LQ",
    createdAt: "2026-07-12T17:20:00.000Z",
    id: "#DD944630",
    items: [
      { id: "espresso", name: "Espresso doble", quantity: 1, unitPrice: 28.0 },
      { id: "empanada", name: "Empanada de pollo", quantity: 2, unitPrice: 24.0 },
      { id: "agua2", name: "Agua mineral", quantity: 1, unitPrice: 16.99 },
    ],
    status: "accepted",
  },
];
