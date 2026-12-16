"use client";

import type { UserResponse } from "@payme/contracts";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";

import { Button } from "@/shared/components/ui/Button";
import { ApiError, toErrorMessage } from "@/shared/lib/api/client";
import { SessionContext } from "@/shared/lib/session/SessionContext";
import { clearSessionToken, useSessionToken } from "@/shared/lib/session/token";

import styles from "../auth.module.css";
import { getCurrentUser, logout } from "../hooks/useAuth";

type SessionResult = {
  /** Token con el que se consultó: descarta respuestas de otra sesión. */
  token: string;
  user?: UserResponse;
  error?: string;
};

/**
 * Protege el workspace: sin sesión manda a `/login` y con sesión carga al
 * usuario antes de mostrar las pantallas. Es una guarda de navegación; los
 * datos los protege el API, que valida el token en cada petición.
 */
export function SessionGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const token = useSessionToken();
  const [result, setResult] = useState<SessionResult | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (token === undefined) {
      return;
    }

    if (token === null) {
      router.replace("/login");
      return;
    }

    const controller = new AbortController();

    getCurrentUser(controller.signal)
      .then((user) => setResult({ token, user }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }

        // El token es válido pero la cuenta ya no existe.
        if (error instanceof ApiError && error.status === 404) {
          clearSessionToken();
          return;
        }

        setResult({ token, error: toErrorMessage(error) });
      });

    return () => controller.abort();
  }, [attempt, router, token]);

  const current = token && result?.token === token ? result : null;
  const user = current?.user;
  const session = useMemo(() => (user ? { logout, user } : null), [user]);

  if (session) {
    return <SessionContext value={session}>{children}</SessionContext>;
  }

  if (current?.error) {
    return (
      <main className={styles.sessionStatus}>
        <p role="alert">{current.error}</p>
        <Button
          onClick={() => {
            setResult(null);
            setAttempt((value) => value + 1);
          }}
        >
          Reintentar
        </Button>
        <Button onClick={logout} variant="secondary">
          Cerrar sesión
        </Button>
      </main>
    );
  }

  return (
    <main aria-busy="true" className={styles.sessionStatus}>
      <p role="status">Cargando…</p>
    </main>
  );
}
