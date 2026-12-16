import type { Metadata } from "next";
import { Suspense } from "react";

import { MaintenanceView } from "@/features/maintenance/components/MaintenanceView";

// SessionGate no dibuja la página hasta comprobar la sesión.
export const instant = false;

export const metadata: Metadata = {
  title: "En mantenimiento",
};

const FEATURES: Record<string, string> = {
  inventory: "Revisar inventario",
  notifications: "Notificaciones",
  prices: "Cambiar precios",
  sales: "Crear venta",
};

type MaintenancePageProps = {
  searchParams: Promise<{ feature?: string | string[] }>;
};

async function MaintenancePageContent({
  searchParams,
}: MaintenancePageProps) {
  const { feature } = await searchParams;
  const featureKey = Array.isArray(feature) ? feature[0] : feature;

  return (
    <MaintenanceView feature={FEATURES[featureKey ?? ""] ?? "Esta sección"} />
  );
}

export default function MaintenancePage({
  searchParams,
}: MaintenancePageProps) {
  return (
    <Suspense fallback={<MaintenanceView feature="Esta sección" />}>
      <MaintenancePageContent searchParams={searchParams} />
    </Suspense>
  );
}
