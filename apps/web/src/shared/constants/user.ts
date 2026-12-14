import type { WorkspaceUser } from "@/shared/types/user";

/**
 * Usuario de ejemplo para la barra superior mientras el backend de
 * autenticación no esté conectado.
 *
 * PENDIENTE: reemplazar por la sesión real. Mientras siga aquí, la identidad
 * de la barra superior es fija y no corresponde a quien inició sesión.
 */
export const WORKSPACE_USER: WorkspaceUser = {
  name: "William Brinko",
  role: "Administrador",
};
