"use client";

import { Button } from "@/shared/components/ui/Button";

type CreateBusinessButtonProps = {
  /** Inicia el alta del negocio. */
  onCreate?: () => void;
};

/**
 * CTA que inicia el flujo de alta del negocio.
 */
export function CreateBusinessButton({ onCreate }: CreateBusinessButtonProps) {
  return (
    <Button onClick={onCreate} size="lg">
      Crear negocio
    </Button>
  );
}
