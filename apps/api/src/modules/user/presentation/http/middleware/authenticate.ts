/**
 * Middleware de autenticación del módulo user: exige un token Bearer
 * válido y resuelve el usuario_id autenticado. Ante cualquier falla
 * responde 401 y devuelve null (respuesta ya enviada).
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import type { AccessTokenService } from "../../../application/ports/outbound/access-token-service.js";

export type Authenticate = (
  req: IncomingMessage,
  res: ServerResponse
) => Promise<string | null>;

function writeUnauthorized(res: ServerResponse, message: string): null {
  res.writeHead(401, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message }));
  return null;
}

export function createAuthenticator(accessTokenService: AccessTokenService): Authenticate {
  return async (req, res) => {
    const match = /^Bearer\s+(.+)$/i.exec(req.headers.authorization ?? "");
    const token = match?.[1]?.trim();
    if (!token) {
      return writeUnauthorized(res, "Falta el token de autorización");
    }

    try {
      return await accessTokenService.verify(token);
    } catch {
      return writeUnauthorized(res, "Token inválido o expirado");
    }
  };
}
