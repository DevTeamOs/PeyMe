export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class EmailAlreadyRegisteredError extends Error {
  constructor(message = "El correo electrónico ya está registrado") {
    super(message);
    this.name = "EmailAlreadyRegisteredError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}