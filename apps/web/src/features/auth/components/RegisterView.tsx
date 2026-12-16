import { BrandPanel } from "./BrandPanel";
import { RegisterForm } from "./RegisterForm";
import styles from "../auth.module.css";

export function RegisterView() {
  return (
    <main className={`${styles.screen} ${styles.registerScreen}`}>
      <BrandPanel />
      <RegisterForm />
    </main>
  );
}