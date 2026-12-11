"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import styles from "../auth.module.css";
import { EyeIcon } from "./EyeIcon";
import {
  getLoginFieldError,
  type LoginField,
} from "../utils/validation";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const [errors, setErrors] = useState<Partial<Record<LoginField, string>>>({});

  function setFieldError(field: LoginField, value: string) {
    const error = getLoginFieldError(field, value);
    setErrors((currentErrors) => {
      const nextErrors = { ...currentErrors };

      if (error) {
        nextErrors[field] = error;
      } else {
        delete nextErrors[field];
      }

      return nextErrors;
    });
  }

  function updateField(field: LoginField, value: string) {
    if (field === "email") {
      setEmail(value);
    } else {
      setPassword(value);
    }

    if (errors[field] && !getLoginFieldError(field, value)) {
      setFieldError(field, value);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<LoginField, string>> = {};

    for (const [field, value] of [
      ["email", email],
      ["password", password],
    ] as const) {
      const error = getLoginFieldError(field, value);
      if (error) {
        nextErrors[field] = error;
      }
    }

    setErrors(nextErrors);
    setNotice("");

    const firstInvalidField = nextErrors.email ? "email" : nextErrors.password ? "password" : null;
    if (firstInvalidField) {
      document.getElementById(firstInvalidField)?.focus();
      return;
    }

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

        <form className={styles.form} noValidate onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="email">Correo</label>
            <input
              aria-describedby={errors.email ? "login-email-error" : undefined}
              aria-invalid={Boolean(errors.email)}
              autoComplete="email"
              id="email"
              name="email"
              onBlur={() => setFieldError("email", email)}
              onChange={(event) => updateField("email", event.target.value)}
              placeholder="ejemplo@correo.com"
              required
              type="email"
              value={email}
            />
            {errors.email && (
              <p className={styles.fieldError} id="login-email-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Contraseña</label>
            <div className={styles.passwordInput}>
              <input
                aria-describedby={errors.password ? "login-password-error" : undefined}
                aria-invalid={Boolean(errors.password)}
                autoComplete="current-password"
                id="password"
                name="password"
                onBlur={() => setFieldError("password", password)}
                onChange={(event) => updateField("password", event.target.value)}
                placeholder="**********"
                required
                type={showPassword ? "text" : "password"}
                value={password}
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
            {errors.password && (
              <p className={styles.fieldError} id="login-password-error" role="alert">
                {errors.password}
              </p>
            )}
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

        <p className={styles.signupPrompt}>
          ¿No tienes cuenta? <Link className={styles.registerLink} href="/register">Regístrate</Link>
        </p>
      </div>
    </section>
  );
}
