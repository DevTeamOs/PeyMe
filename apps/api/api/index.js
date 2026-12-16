// Entrypoint serverless de Vercel (Root Directory: apps/api).
// Importa el handler compilado por `pnpm build` (tsc -> dist/app.js).
import { createApp } from "../dist/app.js";

export default createApp();
