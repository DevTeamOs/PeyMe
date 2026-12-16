"use client";

import type { UserResponse } from "@payme/contracts";
import { createContext, useContext } from "react";

type Session = {
  user: UserResponse;
  logout: () => void;
};

export const SessionContext = createContext<Session | null>(null);

/** Sesión actual. Solo funciona dentro del workspace, que exige haber entrado. */
export function useSession(): Session {
  const session = useContext(SessionContext);

  if (!session) {
    throw new Error("useSession debe usarse dentro de SessionGate.");
  }

  return session;
}
