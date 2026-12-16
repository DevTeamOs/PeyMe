"use client";

import type { ChargeResponse, CreateChargeRequest } from "@payme/contracts";
import { useEffect, useEffectEvent, useState } from "react";

import { apiRequest, toErrorMessage } from "@/shared/lib/api/client";
import type { Sale } from "@/shared/types/sale";
import { toSale } from "@/shared/utils/sales";

const POLLING_INTERVAL_MS = 3000;

/** Crea un cobro CoDi y expone su estado. */
export function useCreateCharge() {
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  /** Devuelve la venta con su QR, o `null` si no se pudo crear. */
  async function createCharge(
    businessId: string,
    request: CreateChargeRequest,
  ): Promise<Sale | null> {
    setError("");
    setIsSubmitting(true);

    try {
      const charge = await apiRequest<ChargeResponse>(
        `/businesses/${businessId}/charges`,
        { body: request, method: "POST" },
      );
      setIsSubmitting(false);
      return toSale(charge);
    } catch (requestError) {
      setError(toErrorMessage(requestError));
      setIsSubmitting(false);
      return null;
    }
  }

  return { createCharge, error, isSubmitting };
}

/**
 * Mientras la venta siga pendiente, pregunta al API si ya se pagó. Avisa una
 * sola vez, cuando queda pagada, expirada o con error.
 */
export function useChargeStatus(
  sale: Sale | null,
  onSettled: (sale: Sale) => void,
) {
  const notifySettled = useEffectEvent(onSettled);
  const path =
    sale?.status === "pending"
      ? `/businesses/${sale.businessId}/charges/${sale.id}`
      : null;

  useEffect(() => {
    if (!path) {
      return;
    }

    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;

    async function check(chargePath: string) {
      try {
        const charge = await apiRequest<ChargeResponse>(chargePath, {
          signal: controller.signal,
        });

        if (controller.signal.aborted) {
          return;
        }

        if (charge.estado !== "pendiente") {
          notifySettled(toSale(charge));
          return;
        }
      } catch {
        // Un fallo de red no cancela el cobro: se vuelve a preguntar.
        if (controller.signal.aborted) {
          return;
        }
      }

      timer = setTimeout(() => check(chargePath), POLLING_INTERVAL_MS);
    }

    timer = setTimeout(() => check(path), POLLING_INTERVAL_MS);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [path]);
}
