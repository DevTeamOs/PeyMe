import type { ReactNode } from "react";

import { SessionGate } from "@/features/auth/components/SessionGate";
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
    <SessionGate>
      <TopbarTitleProvider>
        <div className={styles.workspace}>
          <Sidebar />
          <div className={styles.main}>
            <Topbar />
            <main className={styles.content}>{children}</main>
          </div>
        </div>
      </TopbarTitleProvider>
    </SessionGate>
  );
}
