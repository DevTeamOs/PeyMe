/**
 * Puerto de salida AccessTokenService: emisión y verificación de tokens
 * de acceso stateless, sin que la aplicación conozca el formato concreto.
 */

export interface IssuedAccessToken {
  token: string;
  /** Tiempo de vida del token, en segundos. */
  expiresIn: number;
}

export interface AccessTokenService {
  issue(userId: string): Promise<IssuedAccessToken>;
  /** Devuelve el userId del token o lanza error si es inválido/expirado. */
  verify(token: string): Promise<string>;
}
