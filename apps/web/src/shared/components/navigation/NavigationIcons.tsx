import type { NavigationIconProps } from "@/shared/types/navigation";

const sharedProps = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/**
 * Maletín con "+": crear un negocio. Reproduce la geometría de la referencia,
 * incluido el recorte de la esquina inferior derecha donde se apoya el "+".
 */
export function BusinessPlusIcon({
  className,
  size = 24,
  strokeWidth = 2,
  ...props
}: NavigationIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      height={size}
      viewBox="0 0 24 24"
      width={size}
      {...sharedProps}
      strokeWidth={strokeWidth}
      {...props}
    >
      <defs>
        <mask
          height="24"
          id="payme-business-plus-notch"
          maskUnits="userSpaceOnUse"
          width="24"
          x="0"
          y="0"
        >
          <rect fill="#fff" height="24" width="24" />
          <rect fill="#000" height="11" width="11" x="13" y="13" />
        </mask>
      </defs>
      <g mask="url(#payme-business-plus-notch)">
        <rect height="13" rx="2.5" width="19" x="2" y="8" />
        <path d="M7.5 13V5.5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2V13" />
      </g>
      <path d="M18.5 16v5" />
      <path d="M16 18.5h4.5" />
    </svg>
  );
}

/**
 * Caja registradora: puntos de venta. Cabecera ancha con brazos, cuerpo
 * acampanado, separador y tecla, como en la referencia.
 */
export function CashRegisterIcon({
  className,
  size = 24,
  strokeWidth = 2,
  ...props
}: NavigationIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      height={size}
      viewBox="0 0 24 24"
      width={size}
      {...sharedProps}
      strokeWidth={strokeWidth}
      {...props}
    >
      <path d="M2 7.5V4.5a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v3" />
      <path d="M7 6.5h10l2 14H4z" />
      <path d="M10.5 6.5v14" />
      <rect fill="currentColor" height="2" stroke="none" width="2" x="14" y="15" />
    </svg>
  );
}
