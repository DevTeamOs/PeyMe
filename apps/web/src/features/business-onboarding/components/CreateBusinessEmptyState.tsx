import { CreateBusinessButton } from "./CreateBusinessButton";
import styles from "../business-onboarding.module.css";

type CreateBusinessEmptyStateProps = {
  /** Inicia el alta del negocio. */
  onCreate?: () => void;
};

/**
 * Estado vacío de "Crear negocio": título, explicación y la acción principal
 * centrados en el área de contenido del workspace.
 */
export function CreateBusinessEmptyState({
  onCreate,
}: CreateBusinessEmptyStateProps) {
  return (
    <section
      aria-labelledby="create-business-title"
      className={styles.emptyState}
    >
      <h1 className={styles.title} id="create-business-title">
        Crea tu primer negocio
      </h1>
      <p className={styles.description}>
        Al crear tu negocio podrás generar todos los QR para pagos rápidos con
        CODI
      </p>
      <div className={styles.action}>
        <CreateBusinessButton onCreate={onCreate} />
      </div>
    </section>
  );
}
