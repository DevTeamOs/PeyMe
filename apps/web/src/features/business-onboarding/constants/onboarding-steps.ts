export type OnboardingStep = {
  id: string;
  label: string;
};

/** Pasos del alta de un negocio, en orden. */
export const ONBOARDING_STEPS: readonly OnboardingStep[] = [
  { id: "business", label: "Información del negocio" },
  { id: "team", label: "Propietario y empleados" },
  { id: "payments", label: "Configuración de pagos" },
];
