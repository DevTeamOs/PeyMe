import "dotenv/config";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("Falta DATABASE_URL en las variables de entorno");
}

export const env = {
  port: Number(process.env.PORT ?? 4000),
  databaseUrl,
};