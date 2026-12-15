/**
 * Implementación de PasswordHasher con scrypt asíncrono de node:crypto.
 * Produce y verifica hashes con el formato "salt:hash" en hexadecimal.
 */
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import type { PasswordHasher } from "../../application/ports/outbound/password-hasher.js";

const KEY_LENGTH = 64;

function deriveKey(password: string, salt: string): Promise<Buffer> {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, KEY_LENGTH, (error, derivedKey) => {
      if (error) {
        reject(error);
      } else {
        resolve(derivedKey);
      }
    });
  });
}

export class ScryptPasswordHasher implements PasswordHasher {
  async hash(password: string): Promise<string> {
    const salt = randomBytes(16).toString("hex");
    const derivedKey = await deriveKey(password, salt);
    return `${salt}:${derivedKey.toString("hex")}`;
  }

  async verify(password: string, passwordHash: string): Promise<boolean> {
    const parts = passwordHash.split(":");
    if (parts.length !== 2) return false;

    const [salt, hashHex] = parts as [string, string];
    const expected = Buffer.from(hashHex, "hex");
    if (expected.length !== KEY_LENGTH) return false;

    const derivedKey = await deriveKey(password, salt);
    return timingSafeEqual(derivedKey, expected);
  }
}
