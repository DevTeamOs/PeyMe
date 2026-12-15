//create-user.use-case.ts
import { User } from "../../domain/user.entity.js";
import { UserRepository } from "../ports/outbound/user.repository.js";
import type { PasswordHasher } from "../ports/outbound/password-hasher.js";
import type { CreateUserCommand } from "../dto/create-user.dto.js";
import { ValidationError } from "../../domain/exceptions/user.errors.js";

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

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new ValidationError("El correo electrónico no es válido");
    }

    const passwordRequirements: string[] = [];
    if (password.length < 8) passwordRequirements.push("al menos 8 caracteres");
    if (!/[A-Z]/.test(password)) passwordRequirements.push("una mayúscula");
    if (!/[0-9]/.test(password)) passwordRequirements.push("un número");
    if (!/[^A-Za-z0-9]/.test(password)) passwordRequirements.push("un carácter especial");
    if (passwordRequirements.length > 0) {
      throw new ValidationError(
        `La contraseña debe tener ${passwordRequirements.join(", ")}`
      );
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
