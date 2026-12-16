/**
 * Error de dominio común para entradas inválidas: los adaptadores HTTP
 * lo traducen a un 400 sin depender de errores internos de cada módulo.
 */
export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
