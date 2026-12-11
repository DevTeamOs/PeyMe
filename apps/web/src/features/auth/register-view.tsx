import { BrandPanel } from "./components/BrandPanel";
import { RegisterForm } from "./components/RegisterForm";
import styles from "./auth.module.css";

export function RegisterView() {
  return (
    <main className={styles.screen}>
      <BrandPanel />
      <RegisterForm />
    </main>
  );
}