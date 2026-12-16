"use client";

import { useLayoutEffect, useState } from "react";

import { TopbarTitleOverride } from "@/shared/components/navigation/TopbarTitle";

import { useCreateBusiness } from "../hooks/useCreateBusiness";
import { BusinessDetailsForm } from "./BusinessDetailsForm";
import { BusinessSuccessScreen } from "./BusinessSuccessScreen";
import { CreateBusinessEmptyState } from "./CreateBusinessEmptyState";
import { BusinessReview } from "./BusinessReview";
import { OnboardingStepper } from "./OnboardingStepper";
import { PaymentMethodsForm, type PaymentMethod } from "./PaymentMethodsForm";
import { TeamDetailsForm } from "./TeamDetailsForm";
import styles from "../business-onboarding.module.css";
import type { BusinessDetails } from "../types/business-details";
import type { TeamDetails } from "../types/team-details";
import { getBusinessError } from "../utils/business-validation";

type OnboardingStep = "business" | "team" | "payments" | "review";

/** Flujo de registro de negocio con sus tres pasos de información. */
export function BusinessOnboardingFlow() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("business");
  const [isComplete, setIsComplete] = useState(false);
  const [isEditingFromReview, setIsEditingFromReview] = useState(false);
  const [businessDetails, setBusinessDetails] =
    useState<BusinessDetails | null>(null);
  const [teamDetails, setTeamDetails] = useState<TeamDetails | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [validationError, setValidationError] = useState("");
  const { createBusiness, error, isSubmitting } = useCreateBusiness();

  // Al cerrar el aviso de éxito, o salir de la pantalla con él abierto, el
  // flujo vuelve al inicio: Next conserva el estado y se duplicaría el alta.
  useLayoutEffect(() => {
    if (!isComplete) {
      return;
    }

    return () => {
      setIsComplete(false);
      setIsFormOpen(false);
      setCurrentStep("business");
      setBusinessDetails(null);
      setTeamDetails(null);
      setPaymentMethods([]);
    };
  }, [isComplete]);

  /** El API solo guarda nombre y tipo; los demás datos aún no se envían. */
  const confirm = async () => {
    const nombreNegocio = businessDetails?.name.trim() ?? "";
    const tipoNegocio = businessDetails?.companyType ?? "";
    const nextError = getBusinessError(nombreNegocio, tipoNegocio);

    setValidationError(nextError);

    if (!nextError && (await createBusiness({ nombreNegocio, tipoNegocio }))) {
      setIsComplete(true);
    }
  };

  const continueFrom = (nextStep: OnboardingStep) => {
    if (isEditingFromReview) {
      setIsEditingFromReview(false);
      setCurrentStep("review");
      return;
    }

    setCurrentStep(nextStep);
  };

  if (!isFormOpen) {
    return <CreateBusinessEmptyState onCreate={() => setIsFormOpen(true)} />;
  }

  return (
    <>
      <TopbarTitleOverride>Acerca de tu negocio</TopbarTitleOverride>
      {isComplete ? (
        <BusinessSuccessScreen onClose={() => setIsComplete(false)} />
      ) : (
        <div className={styles.onboarding}>
          {currentStep !== "review" ? (
            <OnboardingStepper
              currentStepId={currentStep}
              onStepSelect={(stepId) => {
                if (
                  stepId === "business" ||
                  stepId === "team" ||
                  stepId === "payments"
                ) {
                  setCurrentStep(stepId);
                }
              }}
            />
          ) : null}
          <div className={styles.card} hidden={currentStep !== "business"}>
            <BusinessDetailsForm
              onContinue={(details) => {
                setBusinessDetails(details);
                continueFrom("team");
              }}
            />
          </div>
          <div className={styles.card} hidden={currentStep !== "team"}>
            <TeamDetailsForm
              onContinue={(details) => {
                setTeamDetails(details);
                continueFrom("payments");
              }}
            />
          </div>
          <div className={styles.card} hidden={currentStep !== "payments"}>
            <PaymentMethodsForm
              onContinue={(methods) => {
                setPaymentMethods(methods);
                continueFrom("review");
              }}
            />
          </div>
          {currentStep === "review" ? (
            <BusinessReview
              business={businessDetails}
              error={validationError || error}
              isSubmitting={isSubmitting}
              onConfirm={confirm}
              onEdit={(step) => {
                setValidationError("");
                setIsEditingFromReview(true);
                setCurrentStep(step);
              }}
              paymentMethods={paymentMethods}
              team={teamDetails}
            />
          ) : null}
        </div>
      )}
    </>
  );
}
