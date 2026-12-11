// Punto de entrada del API.
// Solo debe arrancar el servidor HTTP con lo que entrega la composition root
// (src/composition), donde se conectan los puertos con sus adaptadores.
export {};

import "./config/env.js";
import { testDbConnection, pool } from "./shared/infrastructure/database/supabase/db.js"; //inspectTables, countRows

async function main() {
  try {
    //await testDbConnection();
    //await inspectTables();
    //await countRows("usuarios");
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Error conectando a la BD:", err);
  process.exit(1);
});

