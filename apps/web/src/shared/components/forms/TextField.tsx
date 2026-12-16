import type {
  ChangeEventHandler,
  InputHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

import styles from "./forms.module.css";

type TextFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "onChange"
> & {
  /** Renderiza un `textarea` en lugar de un `input`. */
  multiline?: boolean;
  rows?: TextareaHTMLAttributes<HTMLTextAreaElement>["rows"];
  /** Acepta el evento de cualquiera de los dos controles. */
  onChange?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
};

/**
 * Campo de texto de una línea o multilínea. Mantiene el borde, el radio y la
 * tipografía del sistema de formularios y admite clases extra.
 */
export function TextField({
  className,
  multiline = false,
  rows,
  ...props
}: TextFieldProps) {
  if (multiline) {
    return (
      <textarea
        className={[styles.textarea, className].filter(Boolean).join(" ")}
        rows={rows}
        {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
      />
    );
  }

  return (
    <input
      className={[styles.input, className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
