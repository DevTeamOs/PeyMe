/** Error de dominio cuando el negocio no existe o no pertenece al usuario. */
export class BusinessNotFoundError extends Error {
  constructor() {
    super("Negocio no encontrado");
    this.name = "BusinessNotFoundError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/** Error al comunicarse con el proveedor de pagos (Pey/CoDi). */
export class PaymentProviderError extends Error {
  constructor(
    message: string,
    public readonly upstreamStatus: number | null = null
  ) {
    super(message);
    this.name = "PaymentProviderError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export type WebhookVerificationReason = "not_configured" | "invalid";

/** Firma o configuración inválida del webhook de Pey. */
export class WebhookVerificationError extends Error {
  constructor(
    message: string,
    public readonly reason: WebhookVerificationReason = "invalid"
  ) {
    super(message);
    this.name = "WebhookVerificationError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
