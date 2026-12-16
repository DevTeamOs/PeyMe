import { DashboardView } from "@/features/dashboard/components/DashboardView";

// SessionGate no dibuja la página hasta comprobar la sesión.
export const instant = false;

export default function DashboardPage() {
  return <DashboardView />;
}
