"use client";

import type { ReactNode } from "react";
import {
  ArrowRight,
  Building2,
  CircleHelp,
  CreditCard,
  FileText,
  Users,
} from "lucide-react";

import { Button } from "@/shared/components/ui/Button";

import { COMPANY_TYPES } from "../constants/business-form";
import type { BusinessDetails } from "../types/business-details";
import type { TeamDetails } from "../types/team-details";
import { PAYMENT_METHODS, type PaymentMethod } from "./PaymentMethodsForm";
import styles from "../business-onboarding.module.css";

type ReviewStep = "business" | "team" | "payments";

function ReviewRow({
  label,
  value,
}: {
  label: string;
  value?: string;
}) {
  const isComplete = Boolean(value?.trim());

  return (
    <div className={styles.reviewRow}>
      <span className={styles.reviewLabel}>{label}</span>
      <span
        className={
          isComplete ? styles.reviewValue : styles.reviewIncomplete
        }
      >
        {isComplete ? value : "Sin completar"}
      </span>
    </div>
  );
}

function ReviewSection({
  children,
  icon: Icon,
  onEdit,
  title,
}: {
  children: ReactNode;
  icon: typeof Building2;
  onEdit: () => void;
  title: string;
}) {
  return (
    <section className={styles.reviewSection}>
      <header className={styles.reviewSectionHeader}>
        <h2 className={styles.reviewSectionTitle}>
          <Icon aria-hidden="true" size={18} />
          {title}
        </h2>
        <button
          className={styles.reviewEdit}
          onClick={onEdit}
          type="button"
        >
          Editar
          <ArrowRight aria-hidden="true" size={15} />
        </button>
      </header>
      <div className={styles.reviewRows}>{children}</div>
    </section>
  );
}

function formatTeamSize(value?: string) {
  if (value === "50-plus") return "50 +";
  return value;
}

export function BusinessReview({
  business,
  error,
  isSubmitting,
  onConfirm,
  onEdit,
  paymentMethods,
  team,
}: {
  business: BusinessDetails | null;
  /** Motivo por el que no se pudo guardar el negocio. */
  error: string;
  isSubmitting: boolean;
  team: TeamDetails | null;
  paymentMethods: PaymentMethod[];
  onEdit: (step: ReviewStep) => void;
  onConfirm: () => void;
}) {
  const companyType = COMPANY_TYPES.find(
    (option) => option.value === business?.companyType,
  )?.label;
  const addressValues = [
    business?.street,
    business?.neighborhood,
    business?.city,
    business?.postalCode,
    business?.state,
  ];
  const location = addressValues.some(Boolean)
    ? [
        ...addressValues,
        business?.country === "mx" ? "México" : business?.country,
      ]
        .filter(Boolean)
        .join(", ")
    : undefined;
  const selectedPaymentMethods = PAYMENT_METHODS.filter((method) =>
    paymentMethods.includes(method.value),
  )
    .map((method) => method.label)
    .join(", ");

  return (
    <section aria-labelledby="review-title" className={styles.reviewCard}>
      <header className={styles.reviewHeader}>
        <div className={styles.reviewHeading}>
          <div>
            <h1 className={styles.reviewTitle} id="review-title">
              Todo listo para revisar
            </h1>
            <p className={styles.reviewSubtitle}>
              Verifica lo que has elegido antes de cerrar el recorrido.
            </p>
          </div>
        </div>
      </header>

      <p className={styles.reviewNotice}>
        <CircleHelp aria-hidden="true" size={17} />
        Verifica los datos capturados antes de finalizar tu negocio.
      </p>

      <div className={styles.reviewSections}>
        <ReviewSection
          icon={Building2}
          onEdit={() => onEdit("business")}
          title="Información del negocio"
        >
          <ReviewRow label="Nombre" value={business?.name} />
          <ReviewRow label="Tipo de empresa" value={companyType} />
          <ReviewRow label="Ubicación" value={location} />
        </ReviewSection>

        <ReviewSection
          icon={Users}
          onEdit={() => onEdit("team")}
          title="Perfil y equipo"
        >
          <ReviewRow label="Propietario" value={team?.ownerName} />
          <ReviewRow label="Correo" value={team?.ownerEmail} />
          <ReviewRow label="Teléfono" value={team?.ownerPhone} />
          <ReviewRow
            label="Tamaño del equipo"
            value={formatTeamSize(team?.teamSize)}
          />
          <ReviewRow
            label="Empleados agregados"
            value={team ? String(team.employees.length) : undefined}
          />
        </ReviewSection>

        <ReviewSection
          icon={CreditCard}
          onEdit={() => onEdit("payments")}
          title="Configuración de pagos"
        >
          <ReviewRow
            label="Métodos elegidos"
            value={selectedPaymentMethods}
          />
          <ReviewRow label="Banco" value={undefined} />
          <ReviewRow
            label="CoDi"
            value={paymentMethods.includes("codi") ? "Seleccionado" : "No seleccionado"}
          />
        </ReviewSection>

        <ReviewSection
          icon={FileText}
          onEdit={() => onEdit("business")}
          title="Facturación e impuestos"
        >
          <ReviewRow label="Razón social" />
          <ReviewRow label="RFC" />
          <ReviewRow
            label="Código postal fiscal"
            value={
              business?.sameBillingAddress ? business.postalCode : undefined
            }
          />
          <ReviewRow label="Régimen" />
          <ReviewRow label="Correo de facturación" />
        </ReviewSection>
      </div>

      <footer className={styles.reviewFooter}>
        {error ? (
          <p className={styles.formError} role="alert">
            {error}
          </p>
        ) : null}
        <Button
          className={styles.reviewSubmit}
          disabled={isSubmitting}
          onClick={onConfirm}
          type="button"
        >
          {isSubmitting ? "Guardando…" : "Confirmar"}
          <ArrowRight aria-hidden="true" size={16} />
        </Button>
      </footer>
    </section>
  );
}
