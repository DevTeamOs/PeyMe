import type { MovementStatus, PaymentMethod } from "@payme/contracts";

export type Movement = {
  id: string;
  /** Fecha y hora en ISO 8601. */
  createdAt: string;
  /** Artículos cobrados en el movimiento. */
  quantity: number;
  /** Importe cobrado en centavos. */
  amountInCents: number;
  method: PaymentMethod;
  status: MovementStatus;
};
