import type { WorkspaceUser } from "@/shared/types/user";

/**
 * Usuario de ejemplo para la barra de navegación mientras el backend de
 * autenticación no esté conectado. Reemplazar por la sesión real.
 */
export const WORKSPACE_USER: WorkspaceUser = {
  name: "William Brinko",
  role: "Administrador",
};
