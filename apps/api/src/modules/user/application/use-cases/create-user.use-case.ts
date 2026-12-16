//create-user.use-case.ts
import { User } from "../../domain/user.entity.js";
import { UserRepository } from "../ports/outbound/user.repository.js";
import type { PasswordHasher } from "../ports/outbound/password-hasher.js";
import type { CreateUserCommand } from "../dto/create-user.dto.js";
import { ValidationError } from "../../../../shared/domain/validation-error.js";
import { assertValidEmailFormat } from "../../domain/services/email.policy.js";
import { assertPasswordPolicy } from "../../domain/services/password.policy.js";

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

    assertValidEmailFormat(email);
    assertPasswordPolicy(password);

    const passwordHash = await this.passwordHasher.hash(password);

    return this.userRepository.create({
      nombres,
      apellidos,
      email,
      whatsapp: command.whatsapp?.trim() || null,
      passwordHash,
    });
  }
}
