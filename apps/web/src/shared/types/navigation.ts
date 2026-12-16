import type { ComponentType } from "react";

/** Props que acepta cualquier icono de la navegación. */
export type NavigationIconProps = {
  className?: string;
  size?: number;
  strokeWidth?: number;
  "aria-hidden"?: boolean | "true" | "false";
};

/**
 * Un destino de la navegación principal del workspace.
 * El icono es el componente que representa la sección.
 */
export type NavigationItem = {
  readonly label: string;
  readonly href: string;
  readonly icon: ComponentType<NavigationIconProps>;
};
