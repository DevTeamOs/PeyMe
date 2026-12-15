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

export class WhatsAppAlreadyRegisteredError extends Error {
  constructor(message = "El número de WhatsApp ya está registrado") {
    super(message);
    this.name = "WhatsAppAlreadyRegisteredError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class InvalidCredentialsError extends Error {
  constructor(message = "Credenciales inválidas") {
    super(message);
    this.name = "InvalidCredentialsError";
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
