import { BrandPanel } from "./components/BrandPanel";
import { LoginForm } from "./components/LoginForm";
import styles from "./auth.module.css";

export function AuthView() {
  return (
    <main className={styles.screen}>
      <BrandPanel />
      <LoginForm />
    </main>
  );
}
