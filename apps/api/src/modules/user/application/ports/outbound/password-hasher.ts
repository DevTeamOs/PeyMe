/**
 * Puerto de salida PasswordHasher: define cómo la capa de aplicación
 * transforma una contraseña en su hash y cómo la verifica contra un
 * hash guardado, sin acoplarse a node:crypto.
 */
export interface PasswordHasher {
  hash(password: string): Promise<string>;
  verify(password: string, passwordHash: string): Promise<boolean>;
}
