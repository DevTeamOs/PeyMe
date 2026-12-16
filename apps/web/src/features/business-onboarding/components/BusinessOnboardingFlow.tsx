"use client";

import Link from "next/link";
import { useState } from "react";

import { TopbarTitleOverride } from "@/shared/components/navigation/TopbarTitle";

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
        <BusinessSuccessScreen
          onClose={() => {
            setIsFormOpen(false);
            setCurrentStep("business");
            setIsComplete(false);
            setBusinessDetails(null);
            setTeamDetails(null);
            setPaymentMethods([]);
          }}
        />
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
              onConfirm={() => setIsComplete(true)}
              onEdit={(step) => {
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
