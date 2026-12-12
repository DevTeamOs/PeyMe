import type { ReactNode } from "react";

import { NavBar } from "@/shared/components/navigation/NavBar";
import { NavBarTitleProvider } from "@/shared/components/navigation/NavBarTitle";
import { Topbar } from "@/shared/components/navigation/Topbar";

import styles from "./workspace.module.css";

export default function WorkspaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <NavBarTitleProvider>
      <div className={styles.workspace}>
        <Topbar />
        <div className={styles.main}>
          <NavBar />
          <main className={styles.content}>{children}</main>
        </div>
      </div>
    </NavBarTitleProvider>
  );
}
