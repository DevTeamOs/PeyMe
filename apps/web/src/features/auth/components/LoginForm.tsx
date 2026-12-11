"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import styles from "../auth.module.css";

function EyeIcon({ hidden }: { hidden: boolean }) {
  return hidden ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 3l18 18M10.6 10.7a2 2 0 002.7 2.7M9.9 5.3A10.8 10.8 0 0112 5c5.2 0 8.5 4.4 9.5 6-.4.7-1.4 2.1-3 3.4M6.2 6.3C4.2 7.5 2.9 9.3 2.5 11c.6 1 3.9 6 9.5 6 1.1 0 2.1-.2 3-.6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path
        d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("El acceso estará disponible próximamente.");
  }

  return (
    <section className={styles.loginPanel} aria-labelledby="login-title">
      <div className={styles.loginCard}>
        <header className={styles.loginHeader}>
          <h1 id="login-title">¡Bienvenido de Nuevo!</h1>
          <p>
            Ingresa con tu correo electrónico y contraseña para acceder a tu
            gestor de pagos.
          </p>
        </header>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="email">Correo</label>
            <input
              autoComplete="email"
              id="email"
              name="email"
              placeholder="ejemplo@correo.com"
              required
              type="email"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Contraseña</label>
            <div className={styles.passwordInput}>
              <input
                autoComplete="current-password"
                id="password"
                name="password"
                placeholder="**********"
                required
                type={showPassword ? "text" : "password"}
              />
              <button
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                aria-pressed={showPassword}
                className={styles.visibilityButton}
                onClick={() => setShowPassword((visible) => !visible)}
                type="button"
              >
                <EyeIcon hidden={showPassword} />
              </button>
            </div>
          </div>

          <label className={styles.remember}>
            <input name="remember" type="checkbox" />
            <span>Recuérdame</span>
          </label>

          <button className={styles.submitButton} type="submit">
            Iniciar Sesión
          </button>

          <p className={styles.notice} aria-live="polite">
            {notice}
          </p>
        </form>

        <p className={styles.recovery}>
          ¿No puedes iniciar sesión?,{" "}
          <button
            className={styles.recoveryLink}
            onClick={() =>
              setNotice(
                "La recuperación de credenciales estará disponible próximamente.",
              )
            }
            type="button"
          >
            Restaura tus credenciales
          </button>
        </p>
        <p className={styles.signupPrompt}>
          ¿No tienes cuenta? <Link className={styles.registerLink} href="/register">Regístrate</Link>
        </p>
      </div>
    </section>
  );
}
