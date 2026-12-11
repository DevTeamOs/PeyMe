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

export function RegisterForm() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");

  const requirements = [
    { label: "Mínimo 8 caracteres", valid: password.length >= 8 },
    { label: "Al menos una letra mayúscula.", valid: /[A-ZÁÉÍÓÚÑ]/.test(password) },
    { label: "Al menos un número", valid: /\d/.test(password) },
    {
      label: "Al menos un carácter especial",
      valid: /[^A-Za-z0-9ÁÉÍÓÚÑáéíóúñ]/.test(password),
    },
  ];
  const satisfiedCount = requirements.filter((requirement) => requirement.valid).length;
  const strength = Math.min(3, Math.ceil((satisfiedCount / requirements.length) * 3));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("El registro estará disponible próximamente.");
  }

  return (
    <section className={styles.registerPanel} aria-labelledby="register-title">
      <div className={styles.registerCard}>
        <header className={styles.registerHeader}>
          <h1 id="register-title">Registrate</h1>
          <p>Regístrate para crear y administrar los pagos de tu negocio</p>
        </header>

        <form className={styles.registerForm} onSubmit={handleSubmit}>
          <div className={styles.registerFields}>
            <div className={`${styles.field} ${styles.registerField}`}>
              <label htmlFor="first-name">Nombre</label>
              <input
                autoComplete="given-name"
                id="first-name"
                name="firstName"
                placeholder="ejemplo@correo.com"
                required
                type="text"
              />
            </div>

            <div className={`${styles.field} ${styles.registerField}`}>
              <label htmlFor="last-name">Apellidos</label>
              <input
                autoComplete="family-name"
                id="last-name"
                name="lastName"
                placeholder="ejemplo@correo.com"
                required
                type="text"
              />
            </div>

            <div className={`${styles.field} ${styles.registerField} ${styles.registerFieldWide}`}>
              <label htmlFor="register-email">Correo</label>
              <input
                autoComplete="email"
                id="register-email"
                name="email"
                placeholder="ejemplo@correo.com"
                required
                type="email"
              />
            </div>

            <div className={`${styles.field} ${styles.registerField} ${styles.registerFieldWide}`}>
              <label htmlFor="register-password">Contraseña</label>
              <div className={styles.passwordInput}>
                <input
                  autoComplete="new-password"
                  id="register-password"
                  minLength={8}
                  name="password"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="**********"
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                />
                <button
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  aria-pressed={showPassword}
                  className={styles.visibilityButton}
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  <EyeIcon hidden={showPassword} />
                </button>
              </div>

              <div
                className={styles.passwordMeter}
                role="meter"
                aria-label="Requisitos de contraseña cumplidos"
                aria-valuemin={0}
                aria-valuemax={requirements.length}
                aria-valuenow={satisfiedCount}
              >
                {[0, 1, 2].map((segment) => (
                  <span
                    className={`${styles.passwordMeterSegment} ${segment < strength ? styles.passwordMeterActive : ""}`}
                    key={segment}
                  />
                ))}
              </div>

              <ul className={styles.registerRules}>
                {requirements.map((requirement) => (
                  <li
                    className={styles.registerRule}
                    data-valid={requirement.valid}
                    key={requirement.label}
                  >
                    <span className={styles.registerRuleIndicator} aria-hidden="true">
                      {requirement.valid ? "✓" : ""}
                    </span>
                    {requirement.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button className={`${styles.submitButton} ${styles.registerSubmit}`} type="submit">
            Iniciar Sesión
          </button>
          <p className={styles.registerNotice} aria-live="polite">
            {notice}
          </p>
        </form>

        <p className={styles.registerFooter}>
          ¿Ya tienes Cuenta? <Link className={styles.registerLink} href="/login">Inicia Sesión</Link>
        </p>
      </div>
    </section>
  );
}