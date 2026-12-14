//create-user.use-case.ts
import { scryptSync, randomBytes } from "node:crypto";
import { User } from "../../domain/user.entity.js";
import { UserRepository } from "../ports/outbound/user.repository.js";
import { ValidationError } from "../../domain/exceptions/user.errors.js";

export interface CreateUserCommand {
  nombres: string;
  apellidos: string;
  email: string;
  whatsapp?: string | null;
  password: string;
}

export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(command: CreateUserCommand): Promise<User> {
    const nombres = command.nombres?.trim();
    const apellidos = command.apellidos?.trim();
    const email = command.email?.trim().toLowerCase();
    const password = command.password;

    if (!nombres || !apellidos || !email || !password) {
      throw new ValidationError("Nombres, apellidos, correo y contraseña son obligatorios");
    }

    if (password.length < 8) {
      throw new ValidationError("La contraseña debe tener al menos 8 caracteres");
    }

    // Hash seguro con scrypt nativo de Node.js (salt:hash)
    const salt = randomBytes(16).toString("hex");
    const derivedKey = scryptSync(password, salt, 64).toString("hex");
    const passwordHash = `${salt}:${derivedKey}`;

    return this.userRepository.create({
      nombres,
      apellidos,
      emails: email,
      whatsapp: command.whatsapp?.trim() || null,
      passwordHash,
    });
  }
}