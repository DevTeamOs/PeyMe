"use client";

import { Bell } from "lucide-react";
import Link from "next/link";

import { WORKSPACE_USER } from "@/shared/constants/user";
import type { WorkspaceUser } from "@/shared/types/user";
import { getInitials } from "@/shared/utils/user";

import styles from "./Topbar.module.css";
import { TopbarTitle } from "./TopbarTitle";

type TopbarProps = {
  /** Identidad mostrada a la derecha de la barra. */
  user?: WorkspaceUser;
};

/**
 * Barra superior del workspace de PayMe: título de la pantalla, notificaciones
 * e identidad del usuario. Vive a la derecha de la barra lateral y comparte su
 * altura de cabecera.
 */
export function Topbar({ user = WORKSPACE_USER }: TopbarProps) {
  const initials = getInitials(user.name);

  return (
    <header className={styles.topbar}>
      <TopbarTitle />

      <span aria-hidden="true" className={styles.divider} />

      <Link
        aria-label="Notificaciones"
        className={styles.notifications}
        href="/maintenance?feature=notifications"
        title="Notificaciones"
      >
        <Bell aria-hidden="true" size={20} strokeWidth={2} />
      </Link>

      {/* TODO: la identidad es fija hasta conectar la sesión real. */}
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
