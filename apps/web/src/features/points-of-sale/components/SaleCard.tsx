"use client";

import { Button } from "@/shared/components/ui/Button";
import { formatCurrency } from "@/shared/utils/currency";
import { formatDateAndTime } from "@/shared/utils/date";

import type { Sale } from "../types/sale";
import { getItemTotal, getSaleTotal } from "../utils/sales";
import { StatusBadge } from "./StatusBadge";
import styles from "../points-of-sale.module.css";

type SaleCardProps = {
  sale: Sale;
  isSelected: boolean;
  /** Selecciona la venta para verla en el panel de detalles. */
  onSelect: (saleId: string) => void;
  /** Muestra el QR de cobro de la venta. */
  onShowQr: (saleId: string) => void;
};

/** Resumen de una venta: estado, fecha, partidas y total. */
export function SaleCard({ isSelected, onSelect, onShowQr, sale }: SaleCardProps) {
  const { date, time } = formatDateAndTime(sale.createdAt);
  const total = getSaleTotal(sale);

  return (
    <article className={styles.card} data-selected={isSelected}>
      <button
        aria-label={`Ver detalles de la venta ${sale.id}`}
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
        <table className={styles.itemsTable}>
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
                  {formatCurrency(getItemTotal(item.quantity, item.unitPrice))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className={styles.cardTotal}>
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>

        <Button
          className={styles.qrButton}
          onClick={() => onShowQr(sale.id)}
          size="sm"
          variant="primary"
        >
          Mostrar Qr
        </Button>
      </div>
    </article>
  );
}
