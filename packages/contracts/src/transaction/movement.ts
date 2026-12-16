/** Estado de un cobro o movimiento ya registrado. */
export const MOVEMENT_STATUSES = ["accepted", "cancelled"] as const;

export type MovementStatus = (typeof MOVEMENT_STATUSES)[number];

/**
 * Método con el que se cobró un movimiento.
 * El QR no es un método: es el medio para CoDi y para una transferencia.
 */
export const PAYMENT_METHODS = ["transfer", "cash", "codi", "terminal"] as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[number];
