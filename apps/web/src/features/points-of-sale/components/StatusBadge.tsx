import { SALE_STATUS_LABELS } from "../constants/sales";
import type { SaleStatus } from "../types/sale";
import styles from "../points-of-sale.module.css";

type StatusBadgeProps = {
  status: SaleStatus;
};

/** Estado de la venta con el color semántico del sistema. */
export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={styles.badge} data-status={status}>
      {SALE_STATUS_LABELS[status]}
    </span>
  );
}
