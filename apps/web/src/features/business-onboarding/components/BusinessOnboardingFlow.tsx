"use client";

import { useState } from "react";

import { TopbarTitleOverride } from "@/shared/components/navigation/TopbarTitle";

import { BusinessDetailsForm } from "./BusinessDetailsForm";
import { CreateBusinessEmptyState } from "./CreateBusinessEmptyState";
import { OnboardingStepper } from "./OnboardingStepper";
import styles from "../business-onboarding.module.css";

/**
 * Alta de negocio: estado vacío que abre el formulario del primer paso.
 * La barra superior muestra el título de la ruta; con el formulario abierto se
 * ajusta al nombre del paso.
 */
export function BusinessOnboardingFlow() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  if (!isFormOpen) {
    return <CreateBusinessEmptyState onCreate={() => setIsFormOpen(true)} />;
  }

  return (
    <>
      <TopbarTitleOverride>Acerca de tu negocio</TopbarTitleOverride>
      <div className={styles.onboarding}>
        <OnboardingStepper currentStepId="business" />
        <div className={styles.card}>
          <BusinessDetailsForm />
        </div>
      </div>
    </>
  );
}
