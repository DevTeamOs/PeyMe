"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useState, type FormEvent } from "react";

import { toErrorMessage } from "@/shared/lib/api/client";

import styles from "../auth.module.css";
import { login, registerUser, useRedirectWhenLoggedIn } from "../hooks/useAuth";
import { EyeIcon } from "./EyeIcon";
import {
  getRegisterFieldError,
  PASSWORD_RULES,
  type RegisterField,
} from "../utils/validation";

const registerFieldIds: Record<RegisterField, string> = {
  firstName: "first-name",
  lastName: "last-name",
  email: "register-email",
  password: "register-password",
};

export function RegisterForm() {
  const router = useRouter();
  useRedirectWhenLoggedIn();
  const [values, setValues] = useState({ firstName: "", lastName: "", email: "" });
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<RegisterField, string>>>({});

  // Next conserva la pantalla oculta al navegar: no debe guardar los datos.
  useLayoutEffect(() => {
    return () => {
      setValues({ firstName: "", lastName: "", email: "" });
      setPassword("");
      setShowPassword(false);
      setErrors({});
      setFormError("");
      setIsSubmitting(false);
    };
  }, []);

  const requirements = PASSWORD_RULES.map(({ label, test }) => ({
    label,
    valid: test(password),
  }));
  const satisfiedCount = requirements.filter((requirement) => requirement.valid).length;
  const strength = satisfiedCount === 4 ? "high" : satisfiedCount >= 2 ? "medium" : "low";
  const activeSegments = strength === "high" ? 3 : strength === "medium" ? 2 : 1;
  let hasFailedRequirement = false;
  const requirementsWithStatus = requirements.map((requirement) => {
    const status = requirement.valid ? "valid" : hasFailedRequirement ? "pending" : "invalid";
    hasFailedRequirement ||= !requirement.valid;
    return { ...requirement, status };
  });

  function setFieldError(field: RegisterField, value: string) {
    const error = getRegisterFieldError(field, value);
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

  function updateField(field: RegisterField, value: string) {
    if (field === "password") {
      setPassword(value);
    } else {
      setValues((currentValues) => ({ ...currentValues, [field]: value }));
    }

    if (errors[field] && !getRegisterFieldError(field, value)) {
      setFieldError(field, value);
    }
  }

  /** Quita los espacios de los extremos al salir del campo. */
  function trimField(field: Exclude<RegisterField, "password">) {
    const value = values[field].trim();

    setValues((currentValues) => ({ ...currentValues, [field]: value }));
    setFieldError(field, value);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fieldValues: Record<RegisterField, string> = {
      ...values,
      password,
    };
    const nextErrors: Partial<Record<RegisterField, string>> = {};

    for (const field of Object.keys(fieldValues) as RegisterField[]) {
      const error = getRegisterFieldError(field, fieldValues[field]);
      if (error) {
        nextErrors[field] = error;
      }
    }

    setErrors(nextErrors);

    const firstInvalidField = (Object.keys(registerFieldIds) as RegisterField[]).find(
      (field) => nextErrors[field],
    );
    if (firstInvalidField) {
      document.getElementById(registerFieldIds[firstInvalidField])?.focus();
      return;
    }

    const email = values.email.trim();

    setFormError("");
    setIsSubmitting(true);

    try {
      await registerUser({
        nombres: values.firstName.trim(),
        apellidos: values.lastName.trim(),
        email,
        password,
      });
    } catch (error) {
      setFormError(toErrorMessage(error));
      setIsSubmitting(false);
      return;
    }

    try {
      // Al guardarse la sesión, `useRedirectWhenLoggedIn` abre el dashboard.
      await login({ email, password }, false);
    } catch {
      // La cuenta ya existe: solo falta entrar.
      router.push("/login");
    }
  }

  return (
    <section className={styles.registerPanel} aria-labelledby="register-title">
      <div className={styles.registerCard} data-has-password={password.length > 0}>
        <header className={styles.registerHeader}>
          <h1 id="register-title">Registrate</h1>
          <p>Regístrate para crear y administrar los pagos de tu negocio</p>
        </header>

        <form className={styles.registerForm} noValidate onSubmit={handleSubmit}>
          <div className={styles.registerFields}>
            <div className={`${styles.field} ${styles.registerField}`}>
              <label htmlFor="first-name">Nombre</label>
              <input
                aria-describedby={errors.firstName ? "register-first-name-error" : undefined}
                aria-invalid={Boolean(errors.firstName)}
                autoComplete="given-name"
                id="first-name"
                name="firstName"
                onBlur={() => trimField("firstName")}
                onChange={(event) => updateField("firstName", event.target.value)}
                placeholder="Ej. María"
                required
                type="text"
                value={values.firstName}
              />
              {errors.firstName && (
                <p className={styles.fieldError} id="register-first-name-error" role="alert">
                  {errors.firstName}
                </p>
              )}
            </div>

            <div className={`${styles.field} ${styles.registerField}`}>
              <label htmlFor="last-name">Apellidos</label>
              <input
                aria-describedby={errors.lastName ? "register-last-name-error" : undefined}
                aria-invalid={Boolean(errors.lastName)}
                autoComplete="family-name"
                id="last-name"
                name="lastName"
                onBlur={() => trimField("lastName")}
                onChange={(event) => updateField("lastName", event.target.value)}
                placeholder="Ej. García López"
                required
                type="text"
                value={values.lastName}
              />
              {errors.lastName && (
                <p className={styles.fieldError} id="register-last-name-error" role="alert">
                  {errors.lastName}
                </p>
              )}
            </div>

            <div className={`${styles.field} ${styles.registerField} ${styles.registerFieldWide}`}>
              <label htmlFor="register-email">Correo</label>
              <input
                aria-describedby={errors.email ? "register-email-error" : undefined}
                aria-invalid={Boolean(errors.email)}
                autoComplete="email"
                id="register-email"
                name="email"
                onBlur={() => trimField("email")}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="ejemplo@correo.com"
                required
                type="email"
                value={values.email}
              />
              {errors.email && (
                <p className={styles.fieldError} id="register-email-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className={`${styles.field} ${styles.registerField} ${styles.registerFieldWide}`}>
              <label htmlFor="register-password">Contraseña</label>
              <div className={styles.passwordInput}>
                <input
                  aria-describedby={errors.password ? "register-password-error" : undefined}
                  aria-invalid={Boolean(errors.password)}
                  autoComplete="new-password"
                  id="register-password"
                  minLength={8}
                  name="password"
                  onBlur={() => setFieldError("password", password)}
                  onChange={(event) => updateField("password", event.target.value)}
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
              {errors.password && (
                <p className={styles.fieldError} id="register-password-error" role="alert">
                  {errors.password}
                </p>
              )}

              {password.length > 0 && (
                <>
                  <div
                    className={styles.passwordMeter}
                    data-strength={strength}
                    role="meter"
                    aria-label="Seguridad de la contraseña"
                    aria-valuemin={0}
                    aria-valuemax={requirements.length}
                    aria-valuenow={satisfiedCount}
                    aria-valuetext={
                      strength === "high"
                        ? "Alta"
                        : strength === "medium"
                          ? "Intermedia"
                          : "Baja"
                    }
                  >
                    {[0, 1, 2].map((segment) => (
                      <span
                        className={styles.passwordMeterSegment}
                        data-active={segment < activeSegments}
                        key={segment}
                      />
                    ))}
                  </div>

                  <ul className={styles.registerRules}>
                    {requirementsWithStatus.map((requirement) => (
                      <li
                        className={styles.registerRule}
                        data-status={requirement.status}
                        key={requirement.label}
                      >
                        <span className={styles.registerRuleIndicator} aria-hidden="true">
                          {requirement.status === "valid"
                            ? "✓"
                            : requirement.status === "invalid"
                              ? "×"
                              : ""}
                        </span>
                        {requirement.label}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>

          {formError && (
            <p className={styles.formError} role="alert">
              {formError}
            </p>
          )}

          <button
            className={`${styles.submitButton} ${styles.registerSubmit}`}
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? "Creando cuenta…" : "Crear cuenta"}
          </button>
        </form>

        <p className={styles.registerFooter}>
          ¿Ya tienes Cuenta? <Link className={styles.registerLink} href="/login">Inicia Sesión</Link>
        </p>
      </div>
    </section>
  );
}
