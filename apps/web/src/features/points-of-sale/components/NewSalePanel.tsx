"use client";

import type { BusinessResponse } from "@payme/contracts";
import { X } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";

import { SelectField } from "@/shared/components/forms/SelectField";
import { TextField } from "@/shared/components/forms/TextField";
import { Button } from "@/shared/components/ui/Button";
import type { Sale } from "@/shared/types/sale";
import { formatCurrency } from "@/shared/utils/currency";

import { useCreateCharge } from "../hooks/useCharge";
import styles from "../points-of-sale.module.css";
import {
  CONCEPT_MAX_LENGTH,
  getChargeErrors,
  parseAmount,
  type ChargeErrors,
} from "../utils/charge-validation";

type NewSalePanelProps = {
  businesses: readonly BusinessResponse[];
  isLoading: boolean;
  onClose: () => void;
  /** Recibe la venta recién creada, con su QR. */
  onCreated: (sale: Sale) => void;
  /** El API registra también los cobros que fallan. */
  onFailed: () => void;
};

/** Captura de un cobro CoDi: negocio, monto y concepto. */
export function NewSalePanel({
  businesses,
  isLoading,
  onClose,
  onCreated,
  onFailed,
}: NewSalePanelProps) {
  const [selectedBusinessId, setSelectedBusinessId] = useState("");
  const [amount, setAmount] = useState("");
  const [concept, setConcept] = useState("");
  const [errors, setErrors] = useState<ChargeErrors>({});
  const { createCharge, error, isSubmitting } = useCreateCharge();

  // Con un solo negocio no hay nada que elegir.
  const businessId =
    selectedBusinessId || (businesses.length === 1 ? businesses[0].id : "");
  const amountInPesos = parseAmount(amount);
  const hasNoBusinesses = !isLoading && businesses.length === 0;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = getChargeErrors(businessId, amount, concept);
    const firstInvalid = (["business", "amount", "concept"] as const).find(
      (field) => nextErrors[field],
    );

    setErrors(nextErrors);

    if (firstInvalid || amountInPesos === null) {
      document.getElementById(`new-sale-${firstInvalid}`)?.focus();
      return;
    }

    const sale = await createCharge(businessId, {
      concepto: concept.trim(),
      monto: amountInPesos,
    });

    if (sale) {
      onCreated(sale);
    } else {
      onFailed();
    }
  }

  return (
    <aside aria-labelledby="new-sale-title" className={styles.details}>
      <div className={styles.detailsHeader}>
        <div className={styles.detailsRow}>
          <h2 className={styles.detailsTitle} id="new-sale-title">
            Nueva Venta
          </h2>
          <button
            aria-label="Cerrar nueva venta"
            className={styles.detailsClose}
            onClick={onClose}
            title="Cerrar nueva venta"
            type="button"
          >
            <X aria-hidden="true" size={20} strokeWidth={2} />
          </button>
        </div>
      </div>

      <span aria-hidden="true" className={styles.divider} />

      {hasNoBusinesses ? (
        <p className={styles.chargeNotice}>
          Para cobrar primero necesitas un negocio.{" "}
          <Link href="/businesses/new">Crear negocio</Link>
        </p>
      ) : (
        <form
          className={styles.chargeForm}
          id="new-sale-form"
          noValidate
          onSubmit={handleSubmit}
        >
          <div className={styles.chargeField}>
            <label htmlFor="new-sale-business">Negocio</label>
            <SelectField
              aria-describedby={
                errors.business ? "new-sale-business-error" : undefined
              }
              aria-invalid={Boolean(errors.business)}
              disabled={isLoading}
              id="new-sale-business"
              onChange={(event) => setSelectedBusinessId(event.target.value)}
              options={businesses.map(({ id, nombreNegocio }) => ({
                label: nombreNegocio,
                value: id,
              }))}
              placeholder={isLoading ? "Cargando negocios…" : "Elige un negocio"}
              value={businessId}
            />
            {errors.business ? (
              <p
                className={styles.chargeError}
                id="new-sale-business-error"
                role="alert"
              >
                {errors.business}
              </p>
            ) : null}
          </div>

          <div className={styles.chargeField}>
            <label htmlFor="new-sale-amount">Monto (MXN)</label>
            <TextField
              aria-describedby={
                errors.amount ? "new-sale-amount-error" : undefined
              }
              aria-invalid={Boolean(errors.amount)}
              autoComplete="off"
              id="new-sale-amount"
              inputMode="decimal"
              onChange={(event) => setAmount(event.target.value)}
              placeholder="0.00"
              value={amount}
            />
            {errors.amount ? (
              <p
                className={styles.chargeError}
                id="new-sale-amount-error"
                role="alert"
              >
                {errors.amount}
              </p>
            ) : null}
          </div>

          <div className={styles.chargeField}>
            <label htmlFor="new-sale-concept">Concepto</label>
            <TextField
              aria-describedby={
                errors.concept ? "new-sale-concept-error" : undefined
              }
              aria-invalid={Boolean(errors.concept)}
              autoComplete="off"
              id="new-sale-concept"
              maxLength={CONCEPT_MAX_LENGTH}
              onChange={(event) => setConcept(event.target.value)}
              placeholder="Ej. Café y pan"
              value={concept}
            />
            {errors.concept ? (
              <p
                className={styles.chargeError}
                id="new-sale-concept-error"
                role="alert"
              >
                {errors.concept}
              </p>
            ) : null}
          </div>
        </form>
      )}

      <span aria-hidden="true" className={styles.divider} />

      <div className={styles.detailsFooter}>
        <div className={styles.detailsTotal}>
          <span>Total</span>
          <span>{formatCurrency(Math.round((amountInPesos ?? 0) * 100))}</span>
        </div>
        {error ? (
          <p className={styles.chargeError} role="alert">
            {error}
          </p>
        ) : null}
        <Button
          className={styles.qrButton}
          disabled={isSubmitting || isLoading || hasNoBusinesses}
          form="new-sale-form"
          size="sm"
          type="submit"
          variant="primary"
        >
          {isSubmitting ? "Generando…" : "Generar QR"}
        </Button>
      </div>
    </aside>
  );
}
