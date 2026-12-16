/**
 * Lectura y parseo del body JSON compartido por las rutas HTTP.
 * Ante un JSON inválido responde 400 y devuelve null (respuesta ya enviada).
 */
import type { IncomingMessage, ServerResponse } from "node:http";

export async function readRawBody(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks).toString("utf8");
}

export async function parseJsonBody(
  req: IncomingMessage,
  res: ServerResponse
): Promise<{ body: unknown } | null> {
  try {
    const raw = (await readRawBody(req)).trim();
    return { body: raw ? JSON.parse(raw) : {} };
  } catch {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "El cuerpo de la petición debe ser JSON válido" }));
    return null;
  }
}
