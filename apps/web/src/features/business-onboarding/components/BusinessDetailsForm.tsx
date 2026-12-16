"use client";

import { ArrowRight } from "lucide-react";
import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import { CheckboxField } from "@/shared/components/forms/CheckboxField";
import { ChoiceGroup } from "@/shared/components/forms/ChoiceGroup";
import { FormField } from "@/shared/components/forms/FormField";
import { RadioGroup } from "@/shared/components/forms/RadioGroup";
import { SelectField } from "@/shared/components/forms/SelectField";
import { TextField } from "@/shared/components/forms/TextField";
import { Button } from "@/shared/components/ui/Button";

import {
  COMPANY_TYPES,
  COUNTRIES,
  EMPLOYEE_RANGES,
  getCities,
  getMexicanStateValue,
  MEXICAN_STATES,
} from "../constants/business-form";
import type { BusinessDetails } from "../types/business-details";
import styles from "../business-onboarding.module.css";

const INITIAL_VALUES: BusinessDetails = {
  city: "",
  companyType: "",
  /* México es el único país del catálogo y habilita la búsqueda postal. */
  country: "mx",
  description: "",
  employeeCount: "1-20",
  name: "",
  neighborhood: "",
  postalCode: "",
  sameBillingAddress: false,
  state: "",
  street: "",
};

type PostalPlace = {
  "place name": string;
  state: string;
};

type PostalCodeResponse = {
  "post code": string;
  places: PostalPlace[];
};

type PostalCodeLookupStatus =
  | "idle"
  | "loading"
  | "success"
  | "not-found"
  | "error";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isPostalPlace(value: unknown): value is PostalPlace {
  return (
    isRecord(value) &&
    typeof value["place name"] === "string" &&
    typeof value.state === "string"
  );
}

function isPostalCodeResponse(value: unknown): value is PostalCodeResponse {
  return (
    isRecord(value) &&
    typeof value["post code"] === "string" &&
    Array.isArray(value.places) &&
    value.places.every(isPostalPlace)
  );
}

function normalizeLocationName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

type BusinessDetailsFormProps = {
  /** Continúa al siguiente paso del alta. */
  onContinue?: (values: BusinessDetails) => void;
};

/** Formulario del paso "Tu negocio" (datos generales y dirección). */
export function BusinessDetailsForm({ onContinue }: BusinessDetailsFormProps) {
  const [values, setValues] = useState<BusinessDetails>(INITIAL_VALUES);
  const [postalPlaces, setPostalPlaces] = useState<
    readonly { label: string; value: string }[]
  >([]);
  const [postalCodeStatus, setPostalCodeStatus] =
    useState<PostalCodeLookupStatus>("idle");

  const cities = getCities(values.country, values.state);

  useEffect(() => {
    const postalCode = values.postalCode;

    if (values.country !== "mx" || !/^\d{5}$/.test(postalCode)) {
      return;
    }

    const controller = new AbortController();

    const lookupPostalCode = async () => {
      try {
        const response = await fetch(
          `https://api.zippopotam.us/MX/${postalCode}`,
          { signal: controller.signal },
        );

        if (controller.signal.aborted) {
          return;
        }

        if (response.status === 404) {
          setPostalPlaces([]);
          setPostalCodeStatus("not-found");
          return;
        }

        if (!response.ok) {
          throw new Error(`La consulta postal respondió ${response.status}.`);
        }

        const result: unknown = await response.json();

        if (controller.signal.aborted) {
          return;
        }

        if (
          !isPostalCodeResponse(result) ||
          result["post code"] !== postalCode
        ) {
          throw new Error("La respuesta postal no tiene el formato esperado.");
        }

        const placeNames = [
          ...new Set(
            result.places
              .map((place) => place["place name"].trim())
              .filter(Boolean),
          ),
        ];
        const stateValues = result.places.map((place) =>
          getMexicanStateValue(place.state),
        );
        const states = [
          ...new Set(
            stateValues.filter((state): state is string => state !== undefined),
          ),
        ];

        if (placeNames.length === 0) {
          setPostalPlaces([]);
          setPostalCodeStatus("not-found");
          return;
        }

        if (
          stateValues.some((state) => state === undefined) ||
          states.length !== 1
        ) {
          setPostalPlaces([]);
          throw new Error(
            "La respuesta no contiene un único estado válido para el código postal.",
          );
        }

        const stateValue = states[0];
        const citiesForPostalCode = getCities("mx", stateValue);
        const matchingCity = placeNames
          .map((placeName) => {
            const normalizedPlace = normalizeLocationName(placeName);

            return citiesForPostalCode.find((city) => {
              const normalizedCity = normalizeLocationName(city.label);

              return (
                normalizedPlace === normalizedCity ||
                normalizedPlace.includes(normalizedCity)
              );
            });
          })
          .find((city) => city !== undefined);
        const cityValue =
          matchingCity?.value ??
          (stateValue === "ciudad-de-mexico" ? stateValue : "");

        setPostalPlaces(
          placeNames.map((placeName) => ({
            label: placeName,
            value: placeName,
          })),
        );
        setValues((current) => {
          if (current.postalCode !== postalCode || current.country !== "mx") {
            return current;
          }

          return {
            ...current,
            city: cityValue,
            neighborhood: "",
            state: stateValue,
          };
        });
        setPostalCodeStatus("success");
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error("No se pudo consultar el código postal.", error);
        setPostalPlaces([]);
        setPostalCodeStatus("error");
      }
    };

    void lookupPostalCode();

    return () => controller.abort();
  }, [values.country, values.postalCode]);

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

  /** Al cambiar de país se limpian los datos postales del país anterior. */
  const handleCountryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const { value } = event.target;

    setValues((current) => ({
      ...current,
      city: "",
      country: value,
      neighborhood: "",
      postalCode: "",
      state: "",
    }));
    setPostalPlaces([]);
    setPostalCodeStatus("idle");
  };

  const handlePostalCodeChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const postalCode = event.currentTarget.value.replace(/\D/g, "").slice(0, 5);

    setValues((current) => ({
      ...current,
      city: "",
      neighborhood: "",
      postalCode,
      state: "",
    }));
    setPostalPlaces([]);
    setPostalCodeStatus(postalCode.length === 5 ? "loading" : "idle");
  };

  const handleStateChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const state = event.currentTarget.value;

    setValues((current) => ({
      ...current,
      city: "",
      neighborhood: "",
      postalCode: postalPlaces.length > 0 ? "" : current.postalCode,
      state,
    }));
    setPostalPlaces([]);
    setPostalCodeStatus("idle");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // PENDIENTE: el diseño de las siguientes fases del alta no está definido.
    console.log("Datos del negocio", values);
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
            onChange={handleCountryChange}
            options={COUNTRIES}
            placeholder="Seleccione el país"
            value={values.country}
          />
          <div className={styles.addressRow}>
            <TextField
              aria-label="Código postal"
              autoComplete="postal-code"
              id="business-postal-code"
              inputMode="numeric"
              maxLength={5}
              name="postalCode"
              onChange={handlePostalCodeChange}
              pattern="[0-9]{5}"
              placeholder="Código Postal"
              value={values.postalCode}
            />
            <SelectField
              aria-label="Estado"
              disabled={!values.country}
              id="business-state"
              name="state"
              onChange={handleStateChange}
              options={MEXICAN_STATES}
              placeholder="Seleccione el estado"
              value={values.state}
            />
          </div>
          {postalCodeStatus !== "idle" ? (
            <p
              aria-live="polite"
              className={styles.postalCodeStatus}
              data-status={postalCodeStatus}
            >
              {postalCodeStatus === "loading"
                ? "Buscando ubicación..."
                : postalCodeStatus === "success"
                  ? "Ubicación encontrada. Selecciona tu colonia."
                  : postalCodeStatus === "not-found"
                    ? "No encontramos ese código postal. Completa la dirección manualmente."
                    : "No se pudo consultar el código postal. Completa la dirección manualmente."}
            </p>
          ) : null}
          <SelectField
            aria-label="Ciudad"
            disabled={!values.country}
            id="business-city"
            name="city"
            onChange={handleInput}
            options={cities}
            placeholder={
              values.country ? "Seleccione la ciudad" : "Elija primero el país"
            }
            value={values.city}
          />
          {postalPlaces.length > 0 ? (
            <SelectField
              aria-label="Colonia"
              id="business-neighborhood"
              name="neighborhood"
              onChange={handleInput}
              options={postalPlaces}
              placeholder="Seleccione la colonia"
              value={values.neighborhood}
            />
          ) : (
            <TextField
              aria-label="Colonia"
              id="business-neighborhood"
              name="neighborhood"
              onChange={handleInput}
              placeholder="Colonia"
              value={values.neighborhood}
            />
          )}
          <TextField
            aria-label="Calle y número"
            id="business-street"
            name="street"
            onChange={handleInput}
            placeholder="Calle y número"
            value={values.street}
          />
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
