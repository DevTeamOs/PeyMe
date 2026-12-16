import "dotenv/config";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("Falta DATABASE_URL en las variables de entorno");
}

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error("Falta JWT_SECRET en las variables de entorno");
}

function parseCorsOrigins(raw: string | undefined): string[] {
  const origins = (raw ?? "http://localhost:3000")
    .split(",")
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  return origins.length > 0 ? origins : ["http://localhost:3000"];
}

const corsOrigins = parseCorsOrigins(process.env.CORS_ORIGIN);

export const env = {
  port: Number(process.env.PORT ?? 4000),
  databaseUrl,
  jwtSecret,
  corsOrigin: corsOrigins[0] ?? "http://localhost:3000",
  corsOrigins,
  supabaseUrl: process.env.SUPABASE_URL ?? "",
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  codiApiUrl: process.env.CODI_API_URL?.trim() || "https://api.pey.mx",
  codiApiKey: process.env.CODI_API_KEY ?? "",
  codiWebhookSecret: process.env.CODI_WEBHOOK_SECRET ?? "",
  codiBankAccountId: process.env.CODI_BANK_ACCOUNT_ID?.trim() || "",
  isVercel: process.env.VERCEL === "1",
};
