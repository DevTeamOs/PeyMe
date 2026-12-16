// Punto de entrada local del API: arranca un servidor HTTP usando el
// handler reutilizable de app.ts. En Vercel se usa api/index.js con el
// mismo handler, sin servidor persistente.

import http from "node:http";
import { env } from "./config/env.js";
import { createApp } from "./app.js";

function main() {
  const server = http.createServer(createApp());

  server.listen(env.port, () => {
    console.log(`API escuchando en http://localhost:${env.port}`);
  });
}

main();
