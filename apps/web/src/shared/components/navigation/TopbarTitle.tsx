"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  Suspense,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { getWorkspacePageTitle } from "@/shared/utils/navigation";

import styles from "./Topbar.module.css";

type TopbarTitleContextValue = {
  /** Título que una pantalla necesita distinto al de su ruta. */
  override: string | null;
  setOverride: (title: string | null) => void;
};

const TopbarTitleContext = createContext<TopbarTitleContextValue>({
  override: null,
  setOverride: () => {},
});

/**
 * Permite que una pantalla ajuste el título de la barra superior cuando no
 * coincide con el de su ruta (por ejemplo, un paso del alta de negocio).
 * El título por ruta se resuelve en el render, así que la barra nunca aparece
 * vacía al navegar.
 */
export function TopbarTitleProvider({ children }: { children: ReactNode }) {
  const [override, setOverride] = useState<string | null>(null);
  const value = useMemo(() => ({ override, setOverride }), [override]);

  return (
    <TopbarTitleContext.Provider value={value}>
      {children}
    </TopbarTitleContext.Provider>
  );
}

function TopbarTitleText({ title }: { title: string | null }) {
  if (!title) {
    return null;
  }

  return <h1 className={styles.title}>{title}</h1>;
}

function RouteTopbarTitle() {
  const pathname = usePathname();
  const { override } = useContext(TopbarTitleContext);

  return <TopbarTitleText title={override ?? getWorkspacePageTitle(pathname)} />;
}

/**
 * Título de la pantalla actual. `usePathname` puede suspender en rutas con
 * parámetros dinámicos no prerenderizados (`cacheComponents`); en las rutas
 * estáticas se resuelve durante el render del servidor.
 */
export function TopbarTitle() {
  return (
    <Suspense fallback={null}>
      <RouteTopbarTitle />
    </Suspense>
  );
}

/** Declara un título propio para la barra mientras la pantalla está montada. */
export function TopbarTitleOverride({ children }: { children: string }) {
  const { setOverride } = useContext(TopbarTitleContext);

  useEffect(() => {
    setOverride(children);

    return () => setOverride(null);
  }, [children, setOverride]);

  return null;
}
