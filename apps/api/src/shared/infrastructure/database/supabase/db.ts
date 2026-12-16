import { Pool } from "pg";
import { env } from "../../../../config/env.js";

// En Vercel cada invocación serverless debe abrir como máximo una conexión y
// liberarla al quedar inactiva. En local se mantiene un pool normal.
export const pool = new Pool({
  connectionString: env.databaseUrl,
  ssl: { rejectUnauthorized: false },
  max: env.isVercel ? 1 : 10,
  idleTimeoutMillis: env.isVercel ? 10_000 : 30_000,
  connectionTimeoutMillis: 10_000,
  allowExitOnIdle: env.isVercel,
});

/* Probar conexion a la DB Supabase*/
export async function testDbConnection(): Promise<void> {
  const result = await pool.query<{ now: string }>("SELECT NOW() AS now");
  console.log("Conexión a Supabase/PostgreSQL exitosa. Hora servidor:", result.rows[0]?.now);
}

/* Codigo de prueba para mostrar conexion a la db, tablas, y registros de una tabla especifica
export async function inspectTables(): Promise<void> {
  const res = await pool.query<{ table_name: string }>(
    `SELECT table_name
     FROM information_schema.tables
     WHERE table_schema = 'public'
     ORDER BY table_name;`
  );
  console.log(
    "Tablas en public:",
    res.rows.map((r) => r.table_name)
  );
}

export async function countRows(tableName: string): Promise<void> {
  const allowedTables = ["colaboradores", "negocio", "transacciones", "usuarios"];
  if (!allowedTables.includes(tableName)) {
    throw new Error(`Tabla no permitida en prueba: ${tableName}`);
  }

  const res = await pool.query<{ total: string }>(`SELECT COUNT(*)::text AS total FROM ${tableName};`);
  console.log(`Registros en ${tableName}:`, Number(res.rows[0]?.total ?? 0));
}
*/
