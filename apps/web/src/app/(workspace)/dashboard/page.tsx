import styles from "./dashboard.module.css";

export default function DashboardPage() {
  return (
    <section className={styles.dashboard}>
      <h1 className={styles.title}>Dashboard</h1>
      <p className={styles.description}>
        Tu espacio de trabajo PayMe.
      </p>
    </section>
  );
}