"use client";

import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { ArrowRight, BuildingComplexPlus } from "lucide-react";

import { SelectField } from "@/shared/components/forms/SelectField";
import { TextField } from "@/shared/components/forms/TextField";
import { Button } from "@/shared/components/ui/Button";

import {
  COMPANY_TYPES,
  COUNTRIES,
  getCities,
  getMexicanStateValue,
} from "../constants/business-form";
import type { BusinessDetails } from "../types/business-details";
import styles from "../business-onboarding.module.css";

const INITIAL_VALUES: BusinessDetails = {
  city: "",
  companyType: "",
  /* México es el único país del catálogo y habilita la búsqueda postal. */
  country: "mx",
  description: "",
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
  initialValues?: BusinessDetails;
};

/** Formulario del paso "Tu negocio" (datos generales y dirección). */
export function BusinessDetailsForm({
  initialValues = INITIAL_VALUES,
  onContinue,
}: BusinessDetailsFormProps) {
  const [values, setValues] = useState<BusinessDetails>(initialValues);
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onContinue?.(values);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <header>
        <h1 className={styles.formHeading}>Información general de tu negocio</h1>
        <p className={styles.formIntro}>Configura tu espacio de trabajo</p>
      </header>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="business-name">
          Nombre de tu negocio
        </label>
        <TextField
          className={styles.textInput}
          id="business-name"
          name="name"
          onChange={handleInput}
          placeholder="Ej. Estudio"
          value={values.name}
          required
        />
      </div>

      <div className={styles.field}>
        <label className={styles.fieldLabel} htmlFor="business-description">
          Descripción de tu negocio
        </label>
        <TextField
          className={styles.textArea}
          maxLength={500}
          id="business-description"
          multiline
          name="description"
          onChange={handleInput}
          placeholder="Qué haces y qué hace especial a tu negocio..."
          value={values.description}
        />
        <p className={styles.fieldHint}>Una breve descripción es suficiente</p>
      </div>

      <section aria-labelledby="business-company-type-label" className={styles.section}>
        <div>
          <h2 className={styles.sectionHeading} id="business-company-type-label">
            Tipo de empresa
          </h2>
          <p className={styles.sectionDescription}>
            Selecciona la estructura legal de tu negocio.
          </p>
        </div>
        <div className={styles.companyTypes} role="radiogroup" aria-labelledby="business-company-type-label">
          {COMPANY_TYPES.map((option) => (
            <label className={styles.optionCard} key={option.value}>
              <input
                checked={values.companyType === option.value}
                name="companyType"
                onChange={() => setField("companyType", option.value)}
                type="radio"
                value={option.value}
              />
              <BuildingComplexPlus
                aria-hidden="true"
                className={styles.optionIcon}
              />
              <span className={styles.optionCopy}>
                <span className={styles.optionTitle}>{option.label}</span>
              </span>
            </label>
          ))}
        </div>
      </section>

      <section aria-labelledby="business-address-label" className={styles.section}>
        <div>
          <h2 className={styles.sectionHeading} id="business-address-label">
            Ubicación de tu negocio
          </h2>
          <p className={styles.sectionDescription}>
            Indica dónde se encuentra tu negocio
          </p>
        </div>
        <div className={styles.addressStack}>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>País</span>
          <SelectField
            aria-label="País"
            className={styles.selectInput}
            id="business-country"
            name="country"
            onChange={handleCountryChange}
            options={COUNTRIES}
            placeholder="Seleccione el país"
            value={values.country}
          />
          </label>
          <label className={`${styles.field} ${styles.postalCodeField}`}>
            <span className={styles.fieldLabel}>Código Postal</span>
            <TextField
              aria-label="Código postal"
              autoComplete="postal-code"
              className={styles.textInput}
              id="business-postal-code"
              inputMode="numeric"
              maxLength={5}
              name="postalCode"
              onChange={handlePostalCodeChange}
              pattern="[0-9]{5}"
              placeholder="Código Postal"
              value={values.postalCode}
            />
          </label>
          <label className={styles.field}>
            <span className={styles.fieldLabel}>Calle y número</span>
            <TextField
              autoComplete="street-address"
              className={styles.textInput}
              id="business-street"
              name="street"
              onChange={handleInput}
              placeholder="Calle y número"
              value={values.street}
            />
          </label>
          <div className={styles.addressColumns}>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Colonia <span className={styles.fieldHint}>Opcional</span></span>
              {postalPlaces.length > 0 ? (
                <SelectField
                  aria-label="Colonia"
                  className={styles.selectInput}
                  id="business-neighborhood"
                  name="neighborhood"
                  onChange={handleInput}
                  options={postalPlaces}
                  placeholder="Colonia"
                  value={values.neighborhood}
                />
              ) : (
                <TextField
                  aria-label="Colonia"
                  className={styles.textInput}
                  id="business-neighborhood"
                  name="neighborhood"
                  onChange={handleInput}
                  placeholder="Colonia"
                  value={values.neighborhood}
                />
              )}
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Ciudad</span>
              <SelectField
                aria-label="Ciudad"
                className={styles.selectInput}
                disabled={!values.country}
                id="business-city"
                name="city"
                onChange={handleInput}
                options={cities}
                placeholder="Selecciona la ciudad"
                value={values.city}
              />
            </label>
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
        </div>
        <label className={styles.checkboxRow} htmlFor="business-billing-same">
          <input
            checked={values.sameBillingAddress}
            id="business-billing-same"
            onChange={(event) => setField("sameBillingAddress", event.target.checked)}
            type="checkbox"
          />
          <span>Usar esta misma dirección para facturación</span>
        </label>
      </section>

      <div className={styles.formFooter}>
        <Button className={styles.submitButton} type="submit">
          Continuar
          <ArrowRight aria-hidden="true" size={16} strokeWidth={2} />
        </Button>
      </div>
    </form>
  );
}
