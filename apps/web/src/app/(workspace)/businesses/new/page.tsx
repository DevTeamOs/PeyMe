import type { Metadata } from "next";

import { BusinessOnboardingFlow } from "@/features/business-onboarding/components/BusinessOnboardingFlow";

// SessionGate no dibuja la página hasta comprobar la sesión.
export const instant = false;

export const metadata: Metadata = {
  title: "Crear negocio | PayMe",
};

export default function CreateBusinessPage() {
  return <BusinessOnboardingFlow />;
}
