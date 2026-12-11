import { scryptSync, randomBytes } from "node:crypto";
import { User } from "../../domain/user.entity.js";
import { UserRepository } from "../ports/outbound/user.repository.js";

export interface CreateUserCommand {
  nombres: string;
  apellidos: string;
  email: string | string[];
  whatsapp?: string | null;
  password: string;
}

export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(command: CreateUserCommand): Promise<User> {
    const nombres = command.nombres?.trim();
    const apellidos = command.apellidos?.trim();
    const password = command.password;

    if (!nombres || !apellidos || !password) {
      throw new Error("VALIDATION_ERROR: Nombres, apellidos y contraseña son obligatorios");
    }

    if (password.length < 8) {
      throw new Error("VALIDATION_ERROR: La contraseña debe tener al menos 8 caracteres");
    }

    const emails = Array.isArray(command.email)
      ? command.email.map((e) => e.trim().toLowerCase()).filter(Boolean)
      : [command.email?.trim().toLowerCase()].filter(Boolean);

    if (emails.length === 0) {
      throw new Error("VALIDATION_ERROR: Debe proporcionar al menos un correo válido");
    }

    // Hash seguro con scrypt nativo de Node.js (salt:hash)
    const salt = randomBytes(16).toString("hex");
    const derivedKey = scryptSync(password, salt, 64).toString("hex");
    const passwordHash = `${salt}:${derivedKey}`;

    return this.userRepository.create({
      nombres,
      apellidos,
      emails,
      whatsapp: command.whatsapp?.trim() || null,
      passwordHash,
    });
  }
}