export type PaymentMethod = "qr" | "codi" | "terminal";

export type PaymentStatus = "accepted" | "cancelled";

export type Movement = {
  id: string;
  /** Fecha y hora en ISO 8601. */
  createdAt: string;
  /** Artículos cobrados en el movimiento. */
  quantity: number;
  /** Importe cobrado en pesos. */
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
};
