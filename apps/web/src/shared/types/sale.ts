import type { SaleStatus } from "@payme/contracts";

export type SaleItem = {
  id: string;
  name: string;
  quantity: number;
  /** Precio unitario en centavos. */
  unitPriceInCents: number;
};

export type Sale = {
  /** Folio sin `#`: el navegador leería el `#` como ancla en `/points-of-sale/[id]`. */
  id: string;
  /** Código CODI que viaja dentro del QR de cobro. */
  codiCode: string;
  /** Fecha y hora en ISO 8601. */
  createdAt: string;
  status: SaleStatus;
  items: readonly SaleItem[];
};
