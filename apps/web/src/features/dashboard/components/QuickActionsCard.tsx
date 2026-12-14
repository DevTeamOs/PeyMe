import { ArrowRight, Box, DollarSign, QrCode } from "lucide-react";
import Link from "next/link";

import styles from "../dashboard.module.css";

/** Acceso directo a las acciones que se usan a diario. */
export function QuickActionsCard() {
  const actions = [
    {
      description: "Registra un cobro y muestra su QR",
      icon: QrCode,
      label: "Crear venta",
      href: "/points-of-sale",
    },
    {
      description: "Actualiza el precio de tus productos",
      icon: DollarSign,
      label: "Cambiar precios",
      href:"/",
    },
    {
      description: "Consulta la cantidad de tus productos",
      icon: Box,
      label: "Revisar inventario",
      href: "/" ,
    },
  ] as const;

  return (
    <section aria-labelledby="dashboard-quick-actions" className={styles.card}>
      <header className={styles.cardHeader}>
        <h2 className={styles.cardTitle} id="dashboard-quick-actions">
          Accesos rápidos
        </h2>
      </header>

      <div className={styles.quickAction}>
        {actions.map(({ description, icon: Icon, label, href }) => {
          const contents = (
            <>
              <span aria-hidden="true" className={styles.quickActionIcon}>
                <Icon size={18} strokeWidth={1.8} />
              </span>
              <span className={styles.quickActionCopy}>
                <span className={styles.quickActionLabel}>{label}</span>
                <span className={styles.quickActionText}>{description}</span>
              </span>
              <span aria-hidden="true" className={styles.quickActionArrow}>
                <ArrowRight size={16} strokeWidth={2} />
              </span>
            </>
          );

          return href ? (
            <Link className={styles.quickActionButton} href={href} key={label}>
              {contents}
            </Link>
          ) : (
            <button
              aria-label={`${label}, próximamente`}
              className={styles.quickActionButton}
              disabled
              key={label}
              title="Próximamente"
              type="button"
            >
              {contents}
            </button>
          );
        })}
      </div>
    </section>
  );
}
