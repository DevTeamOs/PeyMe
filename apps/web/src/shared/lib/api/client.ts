import type { ApiErrorResponse } from "@payme/contracts";

import { clearSessionToken, getSessionToken } from "@/shared/lib/session/token";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"
).replace(/\/+$/, "");

/** Error con un mensaje listo para mostrar. `status` es 0 si no hubo respuesta. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type ApiRequestOptions = {
  method?: "GET" | "POST";
  body?: unknown;
  /** Las rutas públicas (login y registro) no envían el token. */
  authenticated?: boolean;
  signal?: AbortSignal;
};

function getErrorMessage(payload: unknown): string {
  const message = (payload as Partial<ApiErrorResponse> | null)?.message;

  return typeof message === "string" && message
    ? message
    : "Ocurrió un error inesperado. Intenta de nuevo.";
}

/**
 * Única puerta de salida hacia el backend: agrega el token, desempaqueta
 * `{ data }` y convierte cualquier fallo en un `ApiError`.
 */
export async function apiRequest<T>(
  path: string,
  { authenticated = true, body, method = "GET", signal }: ApiRequestOptions = {},
): Promise<T> {
  const headers: Record<string, string> = {};
  const token = authenticated ? getSessionToken() : null;

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (signal?.aborted) {
      throw error;
    }

    throw new ApiError(
      "No pudimos conectar con el servidor. Intenta de nuevo.",
      0,
    );
  }

  const payload: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    // Token vencido o inválido: se cierra la sesión, salvo que ya haya otra.
    if (response.status === 401 && token && token === getSessionToken()) {
      clearSessionToken();
    }

    throw new ApiError(getErrorMessage(payload), response.status);
  }

  return (payload as { data: T } | null)?.data as T;
}

/** Mensaje para mostrar en pantalla a partir de cualquier error. */
export function toErrorMessage(error: unknown): string {
  return error instanceof ApiError ? error.message : getErrorMessage(null);
}
