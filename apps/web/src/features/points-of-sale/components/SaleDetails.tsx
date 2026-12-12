"use client";

import { Button } from "@/shared/components/ui/Button";
import { formatCurrency } from "@/shared/utils/currency";
import { formatDateAndTime } from "@/shared/utils/date";

import type { Sale } from "../types/sale";
import { getItemTotal, getSaleTotal } from "../utils/sales";
import styles from "../points-of-sale.module.css";

type SaleDetailsProps = {
  sale: Sale;
  /** Genera el QR de cobro de la venta seleccionada. */
  onGenerateQr?: (saleId: string) => void;
};

/** Panel derecho con el detalle de la venta seleccionada. */
export function SaleDetails({ onGenerateQr, sale }: SaleDetailsProps) {
  const { date, time } = formatDateAndTime(sale.createdAt);

  return (
    <aside aria-labelledby="sale-details-title" className={styles.details}>
      <div className={styles.detailsHeader}>
        <h2 className={styles.detailsTitle} id="sale-details-title">
          Detalles de la compra
        </h2>
        <div className={styles.detailsRow}>
          <span className={styles.date}>{date}</span>
          <span className={styles.time}>{time}</span>
        </div>
      </div>

      <span aria-hidden="true" className={styles.divider} />

      <ul className={styles.detailsItems}>
        {sale.items.map((item) => (
          <li className={styles.detailsItem} key={item.id}>
            <span aria-hidden="true" className={styles.thumbnail} />
            <span aria-hidden="true" className={styles.itemSeparator} />
            <span className={styles.itemInfo}>
              <span className={styles.itemTitle}>{item.name}</span>
              <span className={styles.itemMeta}>
                Cantidad: {item.quantity}
              </span>
              <span className={styles.itemPrice}>
                {formatCurrency(getItemTotal(item.quantity, item.unitPrice))}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <span aria-hidden="true" className={styles.divider} />

      <div className={styles.detailsFooter}>
        <div className={styles.detailsTotal}>
          <span>Total</span>
          <span>{formatCurrency(getSaleTotal(sale))}</span>
        </div>
        <Button
          className={styles.qrButton}
          onClick={() => onGenerateQr?.(sale.id)}
          size="sm"
          variant="primary"
        >
          Generar QR
        </Button>
      </div>
    </aside>
  );
}
