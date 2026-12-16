import { SalesView } from "@/features/points-of-sale/components/SalesView";

// SessionGate no dibuja la página hasta comprobar la sesión.
export const instant = false;

export default function PointsOfSalePage() {
  return <SalesView />;
}
