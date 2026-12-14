"use client";

import { ShoppingBag, X } from "lucide-react";

import type { Sale } from "@/shared/types/sale";
import { Button } from "@/shared/components/ui/Button";
import { formatCurrency } from "@/shared/utils/currency";
import { formatDateAndTime } from "@/shared/utils/date";
import { formatSaleFolio, getItemTotal, getSaleTotal } from "@/shared/utils/sales";

import styles from "../points-of-sale.module.css";

type SaleDetailsProps = {
  /** Venta a detallar; `null` es la captura de una venta nueva. */
  sale: Sale | null;
  onClose: () => void;
  /** Genera el QR de cobro de la venta. */
  onGenerateQr?: (saleId: string) => void;
};

/**
 * Panel de detalle de la venta. La cabecera y el pie quedan fijos y solo la
 * lista de artículos crece o se desplaza, así que una venta con muchos
 * productos no mueve el total ni el botón del QR.
 */
export function SaleDetails({ onClose, onGenerateQr, sale }: SaleDetailsProps) {
  const createdAt = sale ? formatDateAndTime(sale.createdAt) : null;

  return (
    <aside aria-labelledby="sale-details-title" className={styles.details}>
      <div className={styles.detailsHeader}>
        <div className={styles.detailsRow}>
          <h2 className={styles.detailsTitle} id="sale-details-title">
            {sale ? "Detalles de la compra" : "Nueva venta"}
          </h2>
          <button
            aria-label="Cerrar detalles"
            className={styles.detailsClose}
            onClick={onClose}
            title="Cerrar detalles"
            type="button"
          >
            <X aria-hidden="true" size={20} strokeWidth={2} />
          </button>
        </div>

        {sale && createdAt ? (
          <div className={styles.detailsRow}>
            <span className={styles.date}>{createdAt.date}</span>
            <span className={styles.time}>{createdAt.time}</span>
          </div>
        ) : null}
      </div>

      <span aria-hidden="true" className={styles.divider} />

      {sale ? (
        <ul
          aria-label={`Artículos de la venta ${formatSaleFolio(sale.id)}`}
          className={styles.detailsItems}
        >
          {sale.items.map((item) => (
            <li className={styles.detailsItem} key={item.id}>
              {/* PENDIENTE: aquí va la imagen del producto. Por ahora, la bolsa. */}
              <span aria-hidden="true" className={styles.itemIcon}>
                <ShoppingBag size={22} strokeWidth={1.75} />
              </span>
              <span aria-hidden="true" className={styles.itemSeparator} />
              <span className={styles.itemInfo}>
                <span className={styles.itemTitle}>{item.name}</span>
                <span className={styles.itemMeta}>
                  Cantidad: {item.quantity}
                </span>
                <span className={styles.itemPrice}>
                  {formatCurrency(getItemTotal(item))}
                </span>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.detailsEmpty}>
          <ShoppingBag
            aria-hidden="true"
            className={styles.detailsEmptyIcon}
            size={40}
            strokeWidth={1.5}
          />
          <p className={styles.detailsEmptyText}>
            Todavía no hay artículos. La captura de la venta se define en la
            siguiente fase.
          </p>
        </div>
      )}

      <span aria-hidden="true" className={styles.divider} />

      <div className={styles.detailsFooter}>
        <div className={styles.detailsTotal}>
          <span>Total</span>
          <span>{formatCurrency(sale ? getSaleTotal(sale) : 0)}</span>
        </div>
        {sale ? (
          <Button
            className={styles.qrButton}
            onClick={() => onGenerateQr?.(sale.id)}
            size="sm"
            variant="primary"
          >
            Generar QR
          </Button>
        ) : null}
      </div>
    </aside>
  );
}
