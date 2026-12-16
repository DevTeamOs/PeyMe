"use client";

import { Bell } from "lucide-react";
import Link from "next/link";

import { useSession } from "@/shared/lib/session/SessionContext";
import { getInitials } from "@/shared/utils/user";

import styles from "./Topbar.module.css";
import { TopbarTitle } from "./TopbarTitle";

/**
 * Barra superior del workspace de PayMe: título de la pantalla, notificaciones
 * e identidad del usuario. Vive a la derecha de la barra lateral y comparte su
 * altura de cabecera.
 */
export function Topbar() {
  const { user } = useSession();
  const firstInitial = user.nombres.trim().charAt(0);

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

      <div className={styles.user}>
        <span aria-hidden="true" className={styles.avatar}>
          {getInitials(`${firstInitial} ${user.apellidos}`)}
        </span>
        <span className={styles.identity}>
          <span className={styles.name}>
            {user.nombres} {user.apellidos}
          </span>
          <span className={styles.email}>{user.email}</span>
        </span>
      </div>
    </header>
  );
}
