"use client";

import { Bell } from "lucide-react";

import { WORKSPACE_USER } from "@/shared/constants/user";
import type { WorkspaceUser } from "@/shared/types/user";
import { getInitials } from "@/shared/utils/user";

import { useNavBarTitle } from "./NavBarTitle";
import styles from "./NavBar.module.css";

type NavBarProps = {
  /** Identidad mostrada a la derecha de la barra. */
  user?: WorkspaceUser;
  /** Acción de la campana. Sin ella el botón queda inerte. */
  onNotificationsClick?: () => void;
};

/**
 * Barra superior del workspace de PayMe: notificaciones e identidad del usuario.
 * Vive a la derecha del rail de navegación y comparte su altura de cabecera.
 */
export function NavBar({ user = WORKSPACE_USER, onNotificationsClick }: NavBarProps) {
  const initials = getInitials(user.name);
  const { title } = useNavBarTitle();

  return (
    <header className={styles.navbar}>
      {title ? <h1 className={styles.title}>{title}</h1> : null}

      <span aria-hidden="true" className={styles.divider} />

      <button
        aria-label="Notificaciones"
        className={styles.notifications}
        onClick={onNotificationsClick}
        title="Notificaciones"
        type="button"
      >
        <Bell aria-hidden="true" size={20} strokeWidth={2} />
      </button>

      <div className={styles.user}>
        <span aria-hidden="true" className={styles.avatar}>
          {initials}
        </span>
        <span className={styles.identity}>
          <span className={styles.name}>{user.name}</span>
          <span className={styles.role}>{user.role}</span>
        </span>
      </div>
    </header>
  );
}
