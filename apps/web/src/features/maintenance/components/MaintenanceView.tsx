import Image from "next/image";
import Link from "next/link";

import styles from "../maintenance.module.css";

type MaintenanceViewProps = {
  feature: string;
};

export function MaintenanceView({ feature }: MaintenanceViewProps) {
  return (
    <section aria-labelledby="maintenance-title" className={styles.screen}>
      <div className={styles.content}>
        <Image
          alt="Gatos con casco trabajando en una construcción"
          className={styles.image}
          height={262}
          priority
          src="/images/gatos.webp"
          width={509}
        />
        <p className={styles.feature}>{feature}</p>
        <h1 className={styles.title} id="maintenance-title">
          En mantenimiento
        </h1>
        <p className={styles.description}>
          Estamos trabajando para que esta función esté disponible pronto.
        </p>
        <Link className={styles.backLink} href="/dashboard">
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
