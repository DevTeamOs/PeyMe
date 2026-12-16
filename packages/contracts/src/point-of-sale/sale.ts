/**
 * Estado de una venta. Distinto del estado de un movimiento: una venta puede
 * seguir pendiente, expirar o fallar; un cobro solo se acepta o se cancela.
 */
export const SALE_STATUSES = ["pending", "accepted", "expired", "error"] as const;

export type SaleStatus = (typeof SALE_STATUSES)[number];
