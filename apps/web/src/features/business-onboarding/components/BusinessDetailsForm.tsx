"use client";

import { ArrowRight } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";

import { CheckboxField } from "@/shared/components/forms/CheckboxField";
import { ChoiceGroup } from "@/shared/components/forms/ChoiceGroup";
import { FormField } from "@/shared/components/forms/FormField";
import { RadioGroup } from "@/shared/components/forms/RadioGroup";
import { SelectField } from "@/shared/components/forms/SelectField";
import { TextField } from "@/shared/components/forms/TextField";
import { Button } from "@/shared/components/ui/Button";

import {
  CITIES,
  COMPANY_TYPES,
  COUNTRIES,
  EMPLOYEE_RANGES,
} from "../constants/business-form";
import type { BusinessDetails } from "../types/business-details";
import styles from "../business-onboarding.module.css";

const INITIAL_VALUES: BusinessDetails = {
  city: "",
  companyType: "",
  country: "",
  description: "",
  employeeCount: "1-20",
  name: "",
  neighborhood: "",
  neighborhoodAlt: "",
  postalCode: "",
  sameBillingAddress: false,
  street: "",
};

type BusinessDetailsFormProps = {
  /** Continúa al siguiente paso del alta. */
  onContinue?: (values: BusinessDetails) => void;
};

/** Formulario del paso "Tu negocio" (datos generales y dirección). */
export function BusinessDetailsForm({ onContinue }: BusinessDetailsFormProps) {
  const [values, setValues] = useState<BusinessDetails>(INITIAL_VALUES);

  const setField = <Key extends keyof BusinessDetails>(
    key: Key,
    value: BusinessDetails[Key],
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const handleInput = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;

    setField(name as keyof BusinessDetails, value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onContinue?.(values);
  };

  return (
    <form className={styles.form} noValidate onSubmit={handleSubmit}>
      <FormField htmlFor="business-name" label="Nombre de tu negocio">
        <TextField
          id="business-name"
          name="name"
          onChange={handleInput}
          placeholder="Ingresa el nombre"
          value={values.name}
        />
      </FormField>

      <FormField htmlFor="business-description" label="Descripción de tu negocio">
        <TextField
          id="business-description"
          multiline
          name="description"
          onChange={handleInput}
          value={values.description}
        />
      </FormField>

      <FormField label="Tipo de compañía" labelId="business-company-type-label">
        <RadioGroup
          labelId="business-company-type-label"
          name="companyType"
          onChange={(value) => setField("companyType", value)}
          options={COMPANY_TYPES}
          value={values.companyType}
        />
      </FormField>

      <FormField label="Número de empleados" labelId="business-employees-label">
        <ChoiceGroup
          labelId="business-employees-label"
          name="employeeCount"
          onChange={(value) => setField("employeeCount", value)}
          options={EMPLOYEE_RANGES}
          value={values.employeeCount}
        />
      </FormField>

      <FormField label="Dirección" labelId="business-address-label">
        <div
          aria-labelledby="business-address-label"
          className={styles.addressStack}
          role="group"
        >
          <SelectField
            aria-label="País"
            id="business-country"
            name="country"
            onChange={handleInput}
            options={COUNTRIES}
            placeholder="Seleccione el país"
            value={values.country}
          />
          <TextField
            aria-label="Calle y número"
            id="business-street"
            name="street"
            onChange={handleInput}
            placeholder="Calle y número"
            value={values.street}
          />
          <TextField
            aria-label="Colonia"
            id="business-neighborhood"
            name="neighborhood"
            onChange={handleInput}
            placeholder="Colonia"
            value={values.neighborhood}
          />
          <div className={styles.addressRow}>
            <TextField
              aria-label="Colonia, segunda línea"
              id="business-neighborhood-alt"
              name="neighborhoodAlt"
              onChange={handleInput}
              placeholder="Colonia"
              value={values.neighborhoodAlt}
            />
            <SelectField
              aria-label="Ciudad"
              id="business-city"
              name="city"
              onChange={handleInput}
              options={CITIES}
              placeholder="Seleccione la ciudad"
              value={values.city}
            />
            <TextField
              aria-label="Código postal"
              id="business-postal-code"
              inputMode="numeric"
              name="postalCode"
              onChange={handleInput}
              placeholder="Código Postal"
              value={values.postalCode}
            />
          </div>
        </div>
      </FormField>

      <FormField
        label="Dirección de facturación"
        labelId="business-billing-label"
      >
        <CheckboxField
          checked={values.sameBillingAddress}
          id="business-billing-same"
          label="Misma que la dirección del negocio"
          onChange={(checked) => setField("sameBillingAddress", checked)}
        />
      </FormField>

      <div className={styles.formFooter}>
        <span aria-hidden="true" className={styles.formDivider} />
        <Button className={styles.submitButton} type="submit">
          Continuar
          <ArrowRight aria-hidden="true" size={20} strokeWidth={2} />
        </Button>
      </div>
    </form>
  );
}
