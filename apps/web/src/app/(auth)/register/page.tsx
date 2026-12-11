import type { Metadata } from "next";
import { RegisterView } from "@/features/auth/components/RegisterView";

export const metadata: Metadata = {
  title: "Registro | PayMe",
};

export default function RegisterPage() {
  return <RegisterView />;
}
