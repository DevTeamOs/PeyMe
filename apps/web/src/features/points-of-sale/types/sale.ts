export type SaleStatus = "accepted" | "denied" | "error";

export type SaleItem = {
  id: string;
  name: string;
  quantity: number;
  /** Precio unitario en pesos. */
  unitPrice: number;
};

export type Sale = {
  id: string;
  /** Código CODI que viaja dentro del QR de cobro. */
  codiCode: string;
  /** Fecha y hora en ISO 8601. */
  createdAt: string;
  status: SaleStatus;
  items: readonly SaleItem[];
};
