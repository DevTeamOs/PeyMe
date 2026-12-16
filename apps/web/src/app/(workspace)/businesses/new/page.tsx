import type { Metadata } from "next";

import { BusinessOnboardingFlow } from "@/features/business-onboarding/components/BusinessOnboardingFlow";

export const metadata: Metadata = {
  title: "Crear negocio",
};

export default function CreateBusinessPage() {
  return <BusinessOnboardingFlow />;
}
