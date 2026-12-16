import type { SaleStatus } from "@payme/contracts";

export type SaleItem = {
  id: string;
  name: string;
  quantity: number;
  /** Precio unitario en centavos. */
  unitPriceInCents: number;
};

export type Sale = {
  /** Identificador de la transacción en el API. */
  id: string;
  businessId: string;
  /** Código CoDi que viaja dentro del QR; `null` si el QR no llegó a crearse. */
  codiCode: string | null;
  /** Vencimiento del QR en ISO 8601; `null` si no vence. */
  expiresAt: string | null;
  /** Fecha y hora en ISO 8601. */
  createdAt: string;
  status: SaleStatus;
  items: readonly SaleItem[];
};
