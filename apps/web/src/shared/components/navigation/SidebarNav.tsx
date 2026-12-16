"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

import type { NavigationItem } from "@/shared/types/navigation";
import { isNavigationItemActive } from "@/shared/utils/navigation";

import styles from "./Sidebar.module.css";

type SidebarNavProps = {
  items: readonly NavigationItem[];
};

type SidebarNavListProps = {
  items: readonly NavigationItem[];
  activeHref: string | null;
};

function SidebarNavList({ items, activeHref }: SidebarNavListProps) {
  return (
    <ul className={styles.list}>
      {items.map((item) => {
        const isActive = item.href === activeHref;
        const Icon = item.icon;

        return (
          <li className={styles.listItem} data-active={isActive} key={item.href}>
            <Link
              aria-current={isActive ? "page" : undefined}
              aria-label={item.label}
              className={styles.link}
              href={item.href}
              title={item.label}
            >
              <Icon
                aria-hidden="true"
                className={styles.linkIcon}
                size={24}
                strokeWidth={2}
              />
              <span className={styles.linkLabel}>{item.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function ActiveSidebarNav({ items }: SidebarNavProps) {
  const pathname = usePathname();
  const activeHref =
    items.find((item) => isNavigationItemActive(pathname, item.href))?.href ?? null;

  return <SidebarNavList activeHref={activeHref} items={items} />;
}

/**
 * Navegación del workspace. `usePathname` puede suspender en rutas con
 * parámetros dinámicos no prerenderizados (`cacheComponents`), por eso el
 * listado se renderiza dentro de un límite de Suspense con un respaldo sin
 * resaltado activo.
 */
export function SidebarNav({ items }: SidebarNavProps) {
  return (
    <nav
      aria-label="Secciones del workspace"
      className={styles.nav}
      id="workspace-navigation"
    >
      <Suspense fallback={<SidebarNavList activeHref={null} items={items} />}>
        <ActiveSidebarNav items={items} />
      </Suspense>
    </nav>
  );
}
