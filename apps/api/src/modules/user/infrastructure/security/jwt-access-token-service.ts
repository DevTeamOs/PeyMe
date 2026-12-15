/**
 * Implementación de AccessTokenService con JWT (HS256) usando `jose`.
 * El token lleva el usuario_id como subject (`sub`) y expira en 7 días.
 */
import { SignJWT, jwtVerify } from "jose";
import type {
  AccessTokenService,
  IssuedAccessToken,
} from "../../../../shared/application/ports/outbound/access-token-service.js";

const EXPIRES_IN_SECONDS = 7 * 24 * 60 * 60;

export class JwtAccessTokenService implements AccessTokenService {
  private readonly secretKey: Uint8Array;

  constructor(secret: string) {
    if (!secret) {
      throw new Error("Falta JWT_SECRET para firmar los tokens");
    }
    this.secretKey = new TextEncoder().encode(secret);
  }

  async issue(userId: string): Promise<IssuedAccessToken> {
    const token = await new SignJWT({})
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(userId)
      .setIssuedAt()
      .setExpirationTime(`${EXPIRES_IN_SECONDS}s`)
      .sign(this.secretKey);

    return { token, expiresIn: EXPIRES_IN_SECONDS };
  }

  async verify(token: string): Promise<string> {
    const { payload } = await jwtVerify(token, this.secretKey, {
      algorithms: ["HS256"],
    });

    if (!payload.sub) {
      throw new Error("Token sin subject");
    }

    return payload.sub;
  }
}
