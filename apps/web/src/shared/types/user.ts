/**
 * Identidad que se muestra en la barra de navegación del workspace.
 * Se completará con la sesión real cuando exista autenticación.
 */
export type WorkspaceUser = {
  readonly name: string;
  readonly role: string;
};
