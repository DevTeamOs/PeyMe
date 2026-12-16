import type { ReactNode } from "react";

import { Sidebar } from "@/shared/components/navigation/Sidebar";
import { Topbar } from "@/shared/components/navigation/Topbar";
import { TopbarTitleProvider } from "@/shared/components/navigation/TopbarTitle";
import styles from "@/shared/layouts/workspace.module.css";

export default function WorkspaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <TopbarTitleProvider>
      <div className={styles.workspace}>
        <Sidebar />
        <div className={styles.main}>
          <Topbar />
          <main className={styles.content}>{children}</main>
        </div>
      </div>
    </TopbarTitleProvider>
  );
}
