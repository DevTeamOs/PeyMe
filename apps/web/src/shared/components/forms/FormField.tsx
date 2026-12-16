import type { ReactNode } from "react";

import styles from "./forms.module.css";

type FormFieldProps = {
  /** Texto de la etiqueta, a la izquierda del control. */
  label: string;
  /** `id` del control cuando la fila tiene un único campo. */
  htmlFor?: string;
  /** `id` de la etiqueta cuando el control es un grupo (radios, tarjetas). */
  labelId?: string;
  children: ReactNode;
};

/**
 * Fila de formulario con la etiqueta en una columna fija y el control a la
 * derecha, como en los formularios del workspace.
 */
export function FormField({
  children,
  htmlFor,
  label,
  labelId,
}: FormFieldProps) {
  return (
    <div className={styles.field}>
      {htmlFor ? (
        <label className={styles.label} htmlFor={htmlFor}>
          {label}
        </label>
      ) : (
        <span className={styles.label} id={labelId}>
          {label}
        </span>
      )}
      <div className={styles.control}>{children}</div>
    </div>
  );
}
