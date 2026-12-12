export type OnboardingStep = {
  id: string;
  label: string;
};

/** Pasos del alta de un negocio, en orden. */
export const ONBOARDING_STEPS: readonly OnboardingStep[] = [
  { id: "business", label: "Tu negocio" },
  { id: "team", label: "Tu perfil y el de tus empleados" },
  { id: "payments", label: "Configuración de pagos" },
  { id: "billing", label: "Facturación e impuestos" },
  { id: "security", label: "Seguridad de tu cuenta" },
  { id: "confirm", label: "Confirme detalles" },
];
