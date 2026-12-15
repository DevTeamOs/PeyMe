/**
 * Composition root del módulo user: crea los adaptadores reales
 * (repositorio PostgreSQL, hasher scrypt y tokens JWT) y los inyecta
 * en los casos de uso, controllers y middleware de autenticación.
 */
import { PgUserRepository } from "../modules/user/infrastructure/persistence/pg-user.repository.js";
import { ScryptPasswordHasher } from "../modules/user/infrastructure/security/scrypt-password-hasher.js";
import { JwtAccessTokenService } from "../modules/user/infrastructure/security/jwt-access-token-service.js";
import { CreateUserUseCase } from "../modules/user/application/use-cases/create-user.use-case.js";
import { GetUserByIdUseCase } from "../modules/user/application/use-cases/get-user-by-id.use-case.js";
import { LoginUserUseCase } from "../modules/user/application/use-cases/login-user.use-case.js";
import { UserController } from "../modules/user/presentation/http/user.controller.js";
import { AuthController } from "../modules/user/presentation/http/auth.controller.js";
import { createAuthenticator } from "../modules/user/presentation/http/middleware/authenticate.js";

export function createUserModule(jwtSecret: string) {
  const userRepository = new PgUserRepository();
  const passwordHasher = new ScryptPasswordHasher();
  const accessTokenService = new JwtAccessTokenService(jwtSecret);

  const createUserUseCase = new CreateUserUseCase(userRepository, passwordHasher);
  const getUserByIdUseCase = new GetUserByIdUseCase(userRepository);
  const loginUserUseCase = new LoginUserUseCase(
    userRepository,
    passwordHasher,
    accessTokenService
  );

  const userController = new UserController(getUserByIdUseCase, createUserUseCase);
  const authController = new AuthController(loginUserUseCase, getUserByIdUseCase);
  const authenticate = createAuthenticator(accessTokenService);

  return { userController, authController, authenticate };
}
