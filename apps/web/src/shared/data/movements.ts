import type { Movement } from "@/shared/types/movement";

/**
 * Movimientos de ejemplo mientras el backend de pagos no esté conectado.
 * PENDIENTE: consultar la API. Las vistas no conocen el origen de los datos,
 * así que al conectar el backend solo cambia este archivo.
 */
export const SAMPLE_MOVEMENTS: readonly Movement[] = [
  {
    amountInCents: 1_850_000,
    createdAt: "2026-07-12T18:12:00.000Z",
    id: "mov-1",
    method: "codi",
    quantity: 4,
    status: "accepted",
  },
  {
    amountInCents: 690_000,
    createdAt: "2026-07-12T17:48:00.000Z",
    id: "mov-2",
    method: "transfer",
    quantity: 3,
    status: "accepted",
  },
  {
    amountInCents: 4_230_000,
    createdAt: "2026-07-11T18:32:00.000Z",
    id: "mov-3",
    method: "terminal",
    quantity: 12,
    status: "accepted",
  },
  {
    amountInCents: 245_000,
    createdAt: "2026-07-11T16:05:00.000Z",
    id: "mov-4",
    method: "transfer",
    quantity: 2,
    status: "cancelled",
  },
  {
    amountInCents: 3_120_000,
    createdAt: "2026-07-10T20:15:00.000Z",
    id: "mov-5",
    method: "codi",
    quantity: 7,
    status: "accepted",
  },
  {
    amountInCents: 985_000,
    createdAt: "2026-07-10T14:40:00.000Z",
    id: "mov-6",
    method: "cash",
    quantity: 5,
    status: "accepted",
  },
  {
    amountInCents: 5_820_000,
    createdAt: "2026-07-09T19:22:00.000Z",
    id: "mov-7",
    method: "terminal",
    quantity: 21,
    status: "accepted",
  },
  {
    amountInCents: 6_805_000,
    createdAt: "2026-07-05T15:10:00.000Z",
    id: "mov-8",
    method: "cash",
    quantity: 18,
    status: "accepted",
  },
];
