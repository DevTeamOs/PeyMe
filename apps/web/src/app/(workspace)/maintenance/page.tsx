import type { Metadata } from "next";

import { MaintenanceView } from "@/features/maintenance/components/MaintenanceView";

export const metadata: Metadata = {
  title: "En mantenimiento",
};

const FEATURES: Record<string, string> = {
  inventory: "Revisar inventario",
  notifications: "Notificaciones",
  prices: "Cambiar precios",
  registration: "Crear cuenta",
  sales: "Crear venta",
};

type MaintenancePageProps = {
  searchParams: Promise<{ feature?: string | string[] }>;
};

export default async function MaintenancePage({
  searchParams,
}: MaintenancePageProps) {
  const { feature } = await searchParams;
  const featureKey = Array.isArray(feature) ? feature[0] : feature;

  return (
    <MaintenanceView feature={FEATURES[featureKey ?? ""] ?? "Esta sección"} />
  );
}
