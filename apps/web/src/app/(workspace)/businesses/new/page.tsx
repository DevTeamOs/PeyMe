import type { Metadata } from "next";

import { MaintenanceView } from "@/features/maintenance/components/MaintenanceView";

export const metadata: Metadata = {
  title: "En mantenimiento",
};

export default function CreateBusinessPage() {
  return <MaintenanceView feature="Crear negocio" />;
}
