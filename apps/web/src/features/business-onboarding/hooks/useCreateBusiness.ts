"use client";

import type { BusinessResponse, CreateBusinessRequest } from "@payme/contracts";
import { useState } from "react";

import { apiRequest, toErrorMessage } from "@/shared/lib/api/client";

/** Envía el alta al API y expone su estado. */
export function useCreateBusiness() {
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  /** Devuelve `true` solo si el negocio quedó guardado. */
  async function createBusiness(request: CreateBusinessRequest) {
    setError("");
    setIsSubmitting(true);

    try {
      await apiRequest<BusinessResponse>("/businesses", {
        body: request,
        method: "POST",
      });
      setIsSubmitting(false);
      return true;
    } catch (requestError) {
      setError(toErrorMessage(requestError));
      setIsSubmitting(false);
      return false;
    }
  }

  return { createBusiness, error, isSubmitting };
}
