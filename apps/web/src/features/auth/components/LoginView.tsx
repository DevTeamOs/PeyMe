import { BrandPanel } from "./BrandPanel";
import { LoginForm } from "./LoginForm";
import styles from "../auth.module.css";

export function LoginView() {
  return (
    <main className={styles.screen}>
      <BrandPanel />
      <LoginForm />
    </main>
  );
}
