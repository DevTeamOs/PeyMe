import { ChevronsUpDown } from "lucide-react";
import type { SelectHTMLAttributes } from "react";

import styles from "./forms.module.css";

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  /** Opciones del select; la primera suele ser el placeholder. */
  options: readonly { label: string; value: string }[];
  /** Texto deshabilitado que se muestra mientras no hay valor. */
  placeholder?: string;
};

/** Select nativo con el chevron de la referencia. */
export function SelectField({
  className,
  options,
  placeholder,
  ...props
}: SelectFieldProps) {
  const isPlaceholderVisible = !props.value;

  return (
    <div className={styles.selectWrapper}>
      <select
        className={[
          styles.select,
          isPlaceholderVisible ? styles.selectPlaceholder : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        {placeholder ? (
          <option disabled value="">
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronsUpDown aria-hidden="true" className={styles.selectIcon} />
    </div>
  );
}
