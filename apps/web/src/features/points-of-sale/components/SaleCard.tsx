"use client";

import type { Sale } from "@/shared/types/sale";
import { Button } from "@/shared/components/ui/Button";
import { formatCurrency } from "@/shared/utils/currency";
import { formatDateAndTime } from "@/shared/utils/date";
import {
  formatSaleFolio,
  getItemTotal,
  getSaleItemCount,
  getSaleTotal,
} from "@/shared/utils/sales";

import styles from "../points-of-sale.module.css";
import { StatusBadge } from "./StatusBadge";

type SaleCardProps = {
  sale: Sale;
  isSelected: boolean;
  /** Abre el detalle de la venta en el panel lateral. */
  onSelect: (saleId: string) => void;
  /** Muestra el QR de cobro de la venta. */
  onShowQr: (saleId: string) => void;
};

/**
 * Resumen de una venta. La cabecera (fecha, hora y estado) queda siempre
 * arriba y el total con la cantidad y el QR siempre abajo: el número de
 * artículos no mueve ninguna de las dos.
 */
export function SaleCard({ isSelected, onSelect, onShowQr, sale }: SaleCardProps) {
  const { date, time } = formatDateAndTime(sale.createdAt);
  const folio = formatSaleFolio(sale.id);
  const total = getSaleTotal(sale);
  const itemCount = getSaleItemCount(sale);

  return (
    <article className={styles.card} data-selected={isSelected}>
      <button
        aria-label={`Ver detalles de la venta ${folio}`}
        aria-pressed={isSelected}
        className={styles.cardHeaderButton}
        onClick={() => onSelect(sale.id)}
        type="button"
      >
        <span className={styles.cardHeaderTop}>
          <StatusBadge status={sale.status} />
        </span>
        <span className={styles.cardHeaderMeta}>
          <span className={styles.date}>{date}</span>
          <span className={styles.time}>{time}</span>
        </span>
      </button>

      <span aria-hidden="true" className={styles.divider} />

      <div className={styles.cardBody}>
        <div className={styles.cardItems}>
          <table className={styles.itemsTable}>
            <caption className={styles.srOnly}>Artículos de la venta {folio}</caption>
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th className={styles.numericCell} scope="col">
                  Cantidad
                </th>
                <th className={styles.numericCell} scope="col">
                  Precio
                </th>
              </tr>
            </thead>
            <tbody>
              {sale.items.map((item) => (
                <tr key={item.id}>
                  <td className={styles.itemNameCell}>{item.name}</td>
                  <td className={styles.numericCell}>{item.quantity}</td>
                  <td className={styles.numericCell}>
                    {formatCurrency(getItemTotal(item))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={styles.cardFooter}>
          <div className={styles.cardTotal}>
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
          <p className={styles.cardCount}>
            {itemCount} {itemCount === 1 ? "artículo" : "artículos"}
          </p>
          {sale.status === "pending" ? (
            <Button
              className={styles.qrButton}
              onClick={() => onShowQr(sale.id)}
              size="sm"
              variant="primary"
            >
              Mostrar QR
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
