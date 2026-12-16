/**
 * Middleware CORS compartido: agrega el origen permitido a todas las
 * respuestas y responde el preflight OPTIONS con 204.
 * Acepta varios orígenes (por ejemplo, local y previews de Vercel).
 */
import type { IncomingMessage, ServerResponse } from "node:http";

export function handleCors(
  req: IncomingMessage,
  res: ServerResponse,
  allowedOrigins: string[]
): boolean {
  const requestOrigin = req.headers.origin;
  const allowAll = allowedOrigins.includes("*");
  const matchedOrigin =
    requestOrigin && allowedOrigins.includes(requestOrigin)
      ? requestOrigin
      : (allowedOrigins[0] ?? "");

  const allowedOrigin = allowAll ? "*" : matchedOrigin;

  if (allowedOrigin) {
    res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
  }
  res.setHeader("Vary", "Origin");

  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Access-Control-Max-Age", "86400");
    res.writeHead(204);
    res.end();
    return true;
  }

  return false;
}
