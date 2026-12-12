"use client";

import { useState } from "react";

import { NavBarTitle } from "@/shared/components/navigation/NavBarTitle";

import { BusinessDetailsForm } from "./BusinessDetailsForm";
import { CreateBusinessEmptyState } from "./CreateBusinessEmptyState";
import { OnboardingStepper } from "./OnboardingStepper";
import styles from "../business-onboarding.module.css";

/**
 * Alta de negocio: estado vacío que abre el formulario del primer paso.
 * El rail de pasos y el título de la barra solo aparecen con el formulario.
 */
export function BusinessOnboardingFlow() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  if (!isFormOpen) {
    return <CreateBusinessEmptyState onCreate={() => setIsFormOpen(true)} />;
  }

  return (
    <>
      <NavBarTitle>Acerca de tu negocio</NavBarTitle>
      <div className={styles.onboarding}>
        <OnboardingStepper currentStepId="business" />
        <div className={styles.card}>
          <BusinessDetailsForm />
        </div>
      </div>
    </>
  );
}
