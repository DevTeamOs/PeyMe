"use client";

import type { CreateBusinessRequest } from "@payme/contracts";
import { useState, type FormEvent } from "react";

import { FormField } from "@/shared/components/forms/FormField";
import { RadioGroup } from "@/shared/components/forms/RadioGroup";
import { TextField } from "@/shared/components/forms/TextField";
import { Button } from "@/shared/components/ui/Button";

import styles from "../business-onboarding.module.css";
import { COMPANY_TYPES } from "../constants/business-form";

type CreateBusinessFormProps = {
  /** Error que devolvió el API. */
  error: string;
  isSubmitting: boolean;
  onSubmit: (request: CreateBusinessRequest) => void;
};

/**
 * Alta con los datos que hoy guarda el API: nombre y tipo. El formulario
 * completo (`BusinessDetailsForm`) espera a que el API acepte los demás.
 */
export function CreateBusinessForm({
  error,
  isSubmitting,
  onSubmit,
}: CreateBusinessFormProps) {
  const [name, setName] = useState("");
  const [companyType, setCompanyType] = useState("");
  const [validationError, setValidationError] = useState("");
  const message = validationError || error;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nombreNegocio = name.trim();

    // Mismos límites que `business.policy.ts` en el API.
    if (nombreNegocio.length < 2 || nombreNegocio.length > 100) {
      setValidationError("El nombre debe tener entre 2 y 100 caracteres.");
      return;
    }

    if (!companyType) {
      setValidationError("Elige el tipo de compañía.");
      return;
    }

    setValidationError("");
    onSubmit({ nombreNegocio, tipoNegocio: companyType });
  }

  return (
    <form className={styles.form} noValidate onSubmit={handleSubmit}>
      <FormField htmlFor="business-name" label="Nombre de tu negocio">
        <TextField
          id="business-name"
          maxLength={100}
          name="name"
          onChange={(event) => setName(event.target.value)}
          placeholder="Ingresa el nombre"
          value={name}
        />
      </FormField>

      <FormField label="Tipo de compañía" labelId="business-company-type-label">
        <RadioGroup
          labelId="business-company-type-label"
          name="companyType"
          onChange={setCompanyType}
          options={COMPANY_TYPES}
          value={companyType}
        />
      </FormField>

      <div className={styles.formFooter}>
        <span aria-hidden="true" className={styles.formDivider} />
        {message ? (
          <p className={styles.formError} role="alert">
            {message}
          </p>
        ) : null}
        <Button
          className={styles.submitButton}
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Creando…" : "Crear negocio"}
        </Button>
      </div>
    </form>
  );
}
