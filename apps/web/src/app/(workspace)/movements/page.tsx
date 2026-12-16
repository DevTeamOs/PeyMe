import { MovementsView } from "@/features/movements/components/MovementsView";

// SessionGate no dibuja la página hasta comprobar la sesión.
export const instant = false;

export default function MovementsPage() {
  return <MovementsView />;
}
