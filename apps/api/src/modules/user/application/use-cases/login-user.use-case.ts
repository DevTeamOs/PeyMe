//login-user.use-case.ts
import type { LoginCommand } from "../dto/login-user.dto.js";
import type { LoginResult } from "../dto/login-result.dto.js";
import type { UserRepository } from "../ports/outbound/user.repository.js";
import type { PasswordHasher } from "../ports/outbound/password-hasher.js";
import type { AccessTokenService } from "../../../../shared/application/ports/outbound/access-token-service.js";
import { ValidationError } from "../../../../shared/domain/validation-error.js";
import { InvalidCredentialsError } from "../../domain/exceptions/user.errors.js";

// Hash con formato válido (salt:hash en ceros) para verificar igual tiempo
// cuando el correo no existe y no filtrar existencia por timing.
const DUMMY_PASSWORD_HASH = `${"0".repeat(32)}:${"0".repeat(128)}`;

export class LoginUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly accessTokenService: AccessTokenService
  ) {}

  async execute(command: LoginCommand): Promise<LoginResult> {
    const email = command.email?.trim().toLowerCase();
    const password = command.password;

    if (!email || !password) {
      throw new ValidationError("El correo y la contraseña son obligatorios");
    }

    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      await this.passwordHasher.verify(password, DUMMY_PASSWORD_HASH);
      throw new InvalidCredentialsError();
    }

    const passwordMatches = await this.passwordHasher.verify(password, user.passwordHash);
    if (!passwordMatches) {
      throw new InvalidCredentialsError();
    }

    const issuedToken = await this.accessTokenService.issue(user.id);
    const { passwordHash: _passwordHash, ...userProfile } = user;

    return {
      accessToken: issuedToken.token,
      expiresIn: issuedToken.expiresIn,
      user: userProfile,
    };
  }
}
