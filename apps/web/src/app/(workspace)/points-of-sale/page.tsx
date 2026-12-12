import { SalesView } from "@/features/points-of-sale/components/SalesView";
import { NavBarTitle } from "@/shared/components/navigation/NavBarTitle";

export default function PointsOfSalePage() {
  return (
    <>
      <NavBarTitle>Ventas por caja u orden</NavBarTitle>
      <SalesView />
    </>
  );
}
