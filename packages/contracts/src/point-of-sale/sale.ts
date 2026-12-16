/**
 * Estado de una venta. Distinto del estado de un movimiento: una venta puede
 * quedar denegada o con error, un cobro solo se acepta o se cancela.
 */
export const SALE_STATUSES = ["accepted", "denied", "error"] as const;

export type SaleStatus = (typeof SALE_STATUSES)[number];
