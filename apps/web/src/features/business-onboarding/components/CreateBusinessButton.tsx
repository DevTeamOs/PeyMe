"use client";

import { Button } from "@/shared/components/ui/Button";

type CreateBusinessButtonProps = {
  /** Inicia el alta del negocio. */
  onCreate?: () => void;
};

/**
 * CTA del onboarding. El formulario de alta todavía no existe, por eso
 * `onCreate` es opcional: la pantalla se conecta cuando el flujo esté listo.
 */
export function CreateBusinessButton({ onCreate }: CreateBusinessButtonProps) {
  return (
    <Button onClick={onCreate} size="lg">
      Crear
    </Button>
  );
}
