"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type NavBarTitleContextValue = {
  title: string | null;
  setTitle: (title: string | null) => void;
};

const NavBarTitleContext = createContext<NavBarTitleContextValue>({
  setTitle: () => {},
  title: null,
});

/** Comparte con `NavBar` el título de la pantalla actual. */
export function NavBarTitleProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState<string | null>(null);
  const value = useMemo(() => ({ setTitle, title }), [title]);

  return (
    <NavBarTitleContext.Provider value={value}>
      {children}
    </NavBarTitleContext.Provider>
  );
}

export function useNavBarTitle() {
  return useContext(NavBarTitleContext);
}

/**
 * Declara el título que la barra superior muestra a la izquierda.
 * Se desmonta con la pantalla y limpia el título.
 */
export function NavBarTitle({ children }: { children: string }) {
  const { setTitle } = useNavBarTitle();

  useEffect(() => {
    setTitle(children);

    return () => setTitle(null);
  }, [children, setTitle]);

  return null;
}
