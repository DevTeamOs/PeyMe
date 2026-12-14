//create-user.use-case.ts
import { User } from "../../domain/user.entity.js";
import { UserRepository } from "../ports/outbound/user.repository.js";
import type { PasswordHasher } from "../ports/outbound/password-hasher.js";
import { ValidationError } from "../../domain/exceptions/user.errors.js";

export interface CreateUserCommand {
  nombres: string;
  apellidos: string;
  email: string;
  whatsapp?: string | null;
  password: string;
}

export class CreateUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher
  ) {}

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

    const passwordHash = await this.passwordHasher.hash(password);

    return this.userRepository.create({
      nombres,
      apellidos,
      emails: email,
      whatsapp: command.whatsapp?.trim() || null,
      passwordHash,
    });
  }
}