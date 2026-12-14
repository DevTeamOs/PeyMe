/**
 * Puerto de salida PasswordHasher: define cómo la capa de aplicación
 * transforma una contraseña en su hash, sin acoplarse a node:crypto.
 */
export interface PasswordHasher {
  hash(password: string): Promise<string>;
}
