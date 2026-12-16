import Link from "next/link";
import { CircleAlert, CircleX } from "lucide-react";

import type { AttentionSummary } from "../utils/dashboard";
import styles from "../dashboard.module.css";

/** Ventas expiradas y con error, con acceso a cada estado en el historial. */
export function AttentionSalesCard({
  summary,
}: {
  summary: AttentionSummary | null;
}) {
  const items = [
    {
      count: summary?.expired,
      description: "El QR venció sin pago",
      icon: CircleX,
      label: "Expiradas",
      status: "expired",
      href: "/points-of-sale?estado=expired",
    },
    {
      count: summary?.error,
      description: "Falló el procesamiento",
      icon: CircleAlert,
      label: "Con error",
      status: "error",
      href: "/points-of-sale?estado=error",
    },
  ] as const;

  return (
    <section aria-labelledby="dashboard-attention" className={styles.card}>
      <header className={styles.cardHeader}>
        <div>
          <h2 className={styles.cardTitle} id="dashboard-attention">
            Ventas que requieren atención
          </h2>
          <p className={styles.attentionNote}>
            {summary
              ? `${summary.needsReview} de ${summary.total} ventas necesitan revisión`
              : "—"}
          </p>
        </div>
      </header>

      <ul className={styles.attentionList}>
        {items.map(({ count, description, icon: Icon, label, status, href }) => (
          <li className={styles.attentionItem} key={status}>
            <span aria-hidden="true" className={styles.attentionIcon} data-status={status}>
              <Icon size={18} strokeWidth={1.8} />
            </span>
            <span className={styles.attentionText}>
              <span className={styles.attentionLabel}>{label}</span>
              <span className={styles.attentionDescription}>{description}</span>
            </span>
            <Link className={styles.attentionLink} href={href}>
              Ver ventas <span aria-hidden="true">&gt;</span>
              <span className={styles.srOnly}>
                {" "}
                {label.toLowerCase()}
                {count === undefined ? "" : ` (${count})`}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
