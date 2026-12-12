"use client";

import styles from "./forms.module.css";

type Option = { label: string; value: string };

type ChoiceGroupProps = {
  /** Id de la etiqueta que titula el grupo. */
  labelId: string;
  name: string;
  options: readonly Option[];
  value: string;
  onChange: (value: string) => void;
};

/**
 * Selección única en tarjetas. La opción activa se pinta con el verde de
 * selección del sistema.
 */
export function ChoiceGroup({
  labelId,
  name,
  onChange,
  options,
  value,
}: ChoiceGroupProps) {
  return (
    <div aria-labelledby={labelId} className={styles.choiceGroup} role="radiogroup">
      {options.map((option) => (
        <label className={styles.choice} key={option.value}>
          <input
            checked={value === option.value}
            name={name}
            onChange={() => onChange(option.value)}
            type="radio"
            value={option.value}
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}
