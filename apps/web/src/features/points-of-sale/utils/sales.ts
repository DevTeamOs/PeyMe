import type { Sale } from "../types/sale";

/** Precio de la línea: cantidad por precio unitario. */
export function getItemTotal(quantity: number, unitPrice: number) {
  return quantity * unitPrice;
}

export function getSaleTotal(sale: Sale) {
  return sale.items.reduce(
    (total, item) => total + getItemTotal(item.quantity, item.unitPrice),
    0,
  );
}
