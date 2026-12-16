"use client";

import {
  HandCoins,
  ListIndentDecrease,
  ListIndentIncrease,
  LogOut,
} from "lucide-react";
import Link from "next/link";

import { WORKSPACE_NAVIGATION } from "@/shared/constants/navigation";
import { useNavigationCollapsed } from "@/shared/hooks/useNavigationCollapsed";
import { useSession } from "@/shared/lib/session/SessionContext";

import styles from "./Sidebar.module.css";
import { SidebarNav } from "./SidebarNav";

/**
 * Barra de navegación lateral del workspace de PayMe.
 * Se ubica en el slot izquierdo del layout autenticado y puede contraerse a
 * un rail de iconos. Las rutas y etiquetas viven en `WORKSPACE_NAVIGATION`.
 */
export function Sidebar() {
  const { collapsed, toggle } = useNavigationCollapsed();
  const { logout } = useSession();
  const ToggleIcon = collapsed ? ListIndentIncrease : ListIndentDecrease;

  return (
    <aside
      aria-label="Navegación del workspace"
      className={styles.sidebar}
      data-collapsed={collapsed}
    >
      <header className={styles.header}>
        <Link
          aria-label="PayMe, ir al dashboard"
          className={styles.brand}
          href="/dashboard"
        >
          <HandCoins
            aria-hidden="true"
            className={styles.brandMark}
            size={40}
            strokeWidth={2}
          />
          <span className={styles.brandName}>PayMe</span>
        </Link>

        <button
          aria-controls="workspace-navigation"
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expandir navegación" : "Contraer navegación"}
          className={styles.collapseButton}
          onClick={toggle}
          title={collapsed ? "Expandir navegación" : "Contraer navegación"}
          type="button"
        >
          <ToggleIcon aria-hidden="true" size={20} strokeWidth={2} />
        </button>
      </header>

      <SidebarNav items={WORKSPACE_NAVIGATION} />

      <footer className={`${styles.footer} ${styles.listItem}`}>
        <button
          aria-label="Cerrar sesión"
          className={`${styles.link} ${styles.logout}`}
          onClick={logout}
          title="Cerrar sesión"
          type="button"
        >
          <LogOut
            aria-hidden="true"
            className={styles.linkIcon}
            size={24}
            strokeWidth={2}
          />
          <span className={styles.linkLabel}>Cerrar sesión</span>
        </button>
      </footer>
    </aside>
  );
}
