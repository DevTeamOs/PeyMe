"use client";

import styles from "./forms.module.css";

type CheckboxFieldProps = {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

/** Checkbox con la etiqueta a la derecha del control. */
export function CheckboxField({
  checked,
  id,
  label,
  onChange,
}: CheckboxFieldProps) {
  return (
    <label className={styles.checkboxOption} htmlFor={id}>
      <input
        checked={checked}
        className={styles.checkbox}
        id={id}
        onChange={(event) => onChange(event.target.checked)}
        type="checkbox"
      />
      {label}
    </label>
  );
}
