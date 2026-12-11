import type { Metadata } from "next";
import { LoginView } from "@/features/auth/components/LoginView";

export const metadata: Metadata = {
  title: "Iniciar sesión | PayMe",
};

export default function LoginPage() {
  return <LoginView />;
}
