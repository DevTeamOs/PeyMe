import type { Sale } from "@/shared/types/sale";

/**
 * Ventas de ejemplo mientras el backend de pagos no esté conectado.
 * PENDIENTE: consultar la API. Las vistas no conocen el origen de los datos,
 * así que al conectar el backend solo cambia este archivo.
 */
export const SAMPLE_SALES: readonly Sale[] = [
  {
    codiCode: "HLA8G4L1B9ZX4",
    createdAt: "2026-07-12T18:12:00.000Z",
    id: "DD945252",
    items: [
      { id: "cafe", name: "Café americano", quantity: 2, unitPriceInCents: 1699 },
      {
        id: "sandwich",
        name: "Sandwich de pavo",
        quantity: 1,
        unitPriceInCents: 1949,
      },
      { id: "pay", name: "Pay de queso", quantity: 1, unitPriceInCents: 3898 },
      { id: "agua", name: "Agua mineral", quantity: 1, unitPriceInCents: 1699 },
    ],
    status: "accepted",
  },
  {
    codiCode: "QRT3M8N2LK7DV",
    createdAt: "2026-07-12T18:12:00.000Z",
    id: "DD945183",
    items: [
      { id: "latte", name: "Latte grande", quantity: 1, unitPriceInCents: 4200 },
      { id: "croissant", name: "Croissant", quantity: 2, unitPriceInCents: 2850 },
      { id: "jugo", name: "Jugo verde", quantity: 1, unitPriceInCents: 3500 },
    ],
    status: "denied",
  },
  {
    codiCode: "BXP6W9J4HF2RN",
    createdAt: "2026-07-12T17:48:00.000Z",
    id: "DD944917",
    items: [
      { id: "bagel", name: "Bagel con queso", quantity: 1, unitPriceInCents: 4600 },
      { id: "te", name: "Té chai", quantity: 2, unitPriceInCents: 3200 },
      { id: "brownie", name: "Brownie", quantity: 1, unitPriceInCents: 2990 },
    ],
    status: "error",
  },
  {
    codiCode: "MZN8C3T7KV5LQ",
    createdAt: "2026-07-12T17:20:00.000Z",
    id: "DD944630",
    items: [
      {
        id: "espresso",
        name: "Espresso doble",
        quantity: 1,
        unitPriceInCents: 2800,
      },
      {
        id: "empanada",
        name: "Empanada de pollo",
        quantity: 2,
        unitPriceInCents: 2400,
      },
      { id: "agua2", name: "Agua mineral", quantity: 1, unitPriceInCents: 1699 },
    ],
    status: "accepted",
  },
  {
    codiCode: "KTL5R2D8WQ6PH",
    createdAt: "2026-07-12T16:45:00.000Z",
    id: "DD944512",
    items: [
      { id: "club", name: "Sandwich club", quantity: 1, unitPriceInCents: 5200 },
      { id: "limonada", name: "Limonada", quantity: 2, unitPriceInCents: 2600 },
    ],
    status: "accepted",
  },
  {
    codiCode: "VND7F4S1XZ3MB",
    createdAt: "2026-07-11T19:05:00.000Z",
    id: "DD944408",
    items: [
      { id: "latte2", name: "Latte grande", quantity: 1, unitPriceInCents: 4200 },
      { id: "capuchino", name: "Capuchino", quantity: 2, unitPriceInCents: 3800 },
      { id: "americano", name: "Café americano", quantity: 3, unitPriceInCents: 1699 },
      {
        id: "pavo",
        name: "Sandwich de pavo",
        quantity: 1,
        unitPriceInCents: 1949,
      },
      { id: "bagel2", name: "Bagel con queso", quantity: 1, unitPriceInCents: 4600 },
      { id: "croissant2", name: "Croissant", quantity: 2, unitPriceInCents: 2850 },
      { id: "brownie2", name: "Brownie", quantity: 1, unitPriceInCents: 2990 },
      { id: "jugo2", name: "Jugo verde", quantity: 2, unitPriceInCents: 3500 },
      { id: "agua3", name: "Agua mineral", quantity: 3, unitPriceInCents: 1699 },
      { id: "te2", name: "Té chai", quantity: 1, unitPriceInCents: 3200 },
    ],
    status: "accepted",
  },
];
