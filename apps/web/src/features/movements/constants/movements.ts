import type { Movement, PaymentMethod } from "../types/movement";

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  qr: "QR",
  codi: "CODI",
  terminal: "Terminal",
};

/** Filtro por estado del cobro; `all` muestra todos los movimientos. */
export const PAYMENT_STATUS_OPTIONS = [
  { label: "Todos los pagos realizados", value: "all" },
  { label: "Pagos aceptados", value: "accepted" },
  { label: "Pagos cancelados", value: "cancelled" },
] as const;

/** Filtro por periodo; la primera opción equivale a no filtrar. */
export const PERIOD_OPTIONS = [
  { label: "Fecha", value: "all" },
  { label: "Hoy", value: "today" },
  { label: "Últimos 7 días", value: "week" },
  { label: "Este mes", value: "month" },
  { label: "Este año", value: "year" },
] as const;

/** Filtro por método de cobro; la primera opción equivale a no filtrar. */
export const METHOD_OPTIONS = [
  { label: "Filtros", value: "all" },
  { label: "QR", value: "qr" },
  { label: "CODI", value: "codi" },
  { label: "Terminal", value: "terminal" },
] as const;

/** Movimientos de ejemplo mientras el backend de pagos no esté conectado. */
export const MOVEMENTS: readonly Movement[] = [
  {
    amount: 18_500,
    createdAt: "2026-07-12T18:12:00.000Z",
    id: "mov-1",
    method: "codi",
    quantity: 4,
    status: "accepted",
  },
  {
    amount: 6_900,
    createdAt: "2026-07-12T17:48:00.000Z",
    id: "mov-2",
    method: "qr",
    quantity: 3,
    status: "accepted",
  },
  {
    amount: 42_300,
    createdAt: "2026-07-11T18:32:00.000Z",
    id: "mov-3",
    method: "terminal",
    quantity: 12,
    status: "accepted",
  },
  {
    amount: 2_450,
    createdAt: "2026-07-11T16:05:00.000Z",
    id: "mov-4",
    method: "qr",
    quantity: 2,
    status: "cancelled",
  },
  {
    amount: 31_200,
    createdAt: "2026-07-10T20:15:00.000Z",
    id: "mov-5",
    method: "codi",
    quantity: 7,
    status: "accepted",
  },
  {
    amount: 9_850,
    createdAt: "2026-07-10T14:40:00.000Z",
    id: "mov-6",
    method: "qr",
    quantity: 5,
    status: "accepted",
  },
  {
    amount: 58_200,
    createdAt: "2026-07-09T19:22:00.000Z",
    id: "mov-7",
    method: "terminal",
    quantity: 21,
    status: "accepted",
  },
  {
    amount: 68_050,
    createdAt: "2026-07-05T15:10:00.000Z",
    id: "mov-8",
    method: "codi",
    quantity: 18,
    status: "accepted",
  },
];

export type MovementStatusFilter = (typeof PAYMENT_STATUS_OPTIONS)[number]["value"];
export type MovementPeriodFilter = (typeof PERIOD_OPTIONS)[number]["value"];
export type MovementMethodFilter = (typeof METHOD_OPTIONS)[number]["value"];
