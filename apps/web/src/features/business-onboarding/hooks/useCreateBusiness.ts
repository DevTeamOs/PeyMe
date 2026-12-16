"use client";

import type { BusinessResponse, CreateBusinessRequest } from "@payme/contracts";
import { useLayoutEffect, useState } from "react";

import { apiRequest, toErrorMessage } from "@/shared/lib/api/client";

/** Envía el alta al API y expone su estado. */
export function useCreateBusiness() {
  const [business, setBusiness] = useState<BusinessResponse | null>(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Next conserva la pantalla oculta al navegar: al volver se puede crear otro.
  useLayoutEffect(() => {
    if (business) {
      return () => setBusiness(null);
    }
  }, [business]);

  async function createBusiness(request: CreateBusinessRequest) {
    setError("");
    setIsSubmitting(true);

    try {
      setBusiness(
        await apiRequest<BusinessResponse>("/businesses", {
          body: request,
          method: "POST",
        }),
      );
    } catch (requestError) {
      setError(toErrorMessage(requestError));
    }

    setIsSubmitting(false);
  }

  return { business, createBusiness, error, isSubmitting };
}
