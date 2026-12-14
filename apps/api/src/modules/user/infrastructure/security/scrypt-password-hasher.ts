/**
 * Implementación de PasswordHasher con scrypt asíncrono de node:crypto.
 * Produce el formato "salt:hash" en hexadecimal.
 */
import { randomBytes, scrypt } from "node:crypto";
import type { PasswordHasher } from "../../application/ports/outbound/password-hasher.js";

export class ScryptPasswordHasher implements PasswordHasher {
  async hash(password: string): Promise<string> {
    const salt = randomBytes(16).toString("hex");
    const derivedKey = await new Promise<Buffer>((resolve, reject) => {
      scrypt(password, salt, 64, (error, derivedKey) => {
        if (error) {
          reject(error);
        } else {
          resolve(derivedKey);
        }
      });
    });
    return `${salt}:${derivedKey.toString("hex")}`;
  }
}
