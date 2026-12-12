"use client";

import styles from "./forms.module.css";

type Option = { label: string; value: string };

type RadioGroupProps = {
  /** Id de la etiqueta que titula el grupo. */
  labelId: string;
  name: string;
  options: readonly Option[];
  value: string;
  onChange: (value: string) => void;
};

/** Grupo de radios vertical con etiqueta compartida. */
export function RadioGroup({
  labelId,
  name,
  onChange,
  options,
  value,
}: RadioGroupProps) {
  return (
    <div aria-labelledby={labelId} className={styles.radioGroup} role="radiogroup">
      {options.map((option) => (
        <label className={styles.radioOption} key={option.value}>
          <input
            checked={value === option.value}
            className={styles.radio}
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
