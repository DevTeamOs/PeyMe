"use client";

import type {
  CreateUserRequest,
  LoginRequest,
  LoginResponse,
  UserResponse,
} from "@payme/contracts";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { apiRequest } from "@/shared/lib/api/client";
import {
  clearSessionToken,
  saveSessionToken,
  useSessionToken,
} from "@/shared/lib/session/token";

export async function login(credentials: LoginRequest, remember: boolean) {
  const { accessToken } = await apiRequest<LoginResponse>("/auth/login", {
    authenticated: false,
    body: credentials,
    method: "POST",
  });

  saveSessionToken(accessToken, remember);
}

export function registerUser(request: CreateUserRequest) {
  return apiRequest<UserResponse>("/users", {
    authenticated: false,
    body: request,
    method: "POST",
  });
}

export function getCurrentUser(signal: AbortSignal) {
  return apiRequest<UserResponse>("/auth/me", { signal });
}

export function logout() {
  // El token es stateless: basta con descartarlo, aunque el aviso al API falle.
  apiRequest("/auth/logout", { method: "POST" }).catch(() => {});
  clearSessionToken();
}

/** Lleva al dashboard en cuanto hay sesión: al entrar o si ya se recordaba. */
export function useRedirectWhenLoggedIn() {
  const router = useRouter();
  const token = useSessionToken();

  useEffect(() => {
    if (token) {
      router.replace("/dashboard");
    }
  }, [router, token]);
}
