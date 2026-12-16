import type { ButtonHTMLAttributes } from "react";

import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Jerarquía visual del botón. */
  variant?: ButtonVariant;
  /** `lg` es la acción principal de una pantalla; `sm`, la de una tarjeta. */
  size?: ButtonSize;
};

/**
 * Botón base de PayMe. Compone las variantes y tamaños del sistema y deja
 * pasar cualquier atributo nativo (`onClick`, `disabled`, `aria-*`, `type`).
 */
export function Button({
  className,
  size = "md",
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(" ");

  return <button className={classes} type={type} {...props} />;
}
