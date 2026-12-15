/**
 * Middleware CORS compartido: agrega el origen permitido a todas las
 * respuestas y responde el preflight OPTIONS con 204.
 */
import type { IncomingMessage, ServerResponse } from "node:http";

export function handleCors(
  req: IncomingMessage,
  res: ServerResponse,
  corsOrigin: string
): boolean {
  res.setHeader("Access-Control-Allow-Origin", corsOrigin);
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
