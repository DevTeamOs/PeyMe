"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/shared/components/ui/Button";

import styles from "../business-onboarding.module.css";

type BusinessSuccessScreenProps = {
  /** Cierra el modal y vuelve a la pantalla inicial de crear negocio. */
  onClose: () => void;
};

/**
 * Modal de "Registro exitoso": palomita animada que se dibuja sola,
 * mensaje de confirmación y un botón para volver al inicio.
 */
export function BusinessSuccessScreen({ onClose }: BusinessSuccessScreenProps) {
  const modalRef = useRef<HTMLElement>(null);

  useEffect(() => {
    modalRef.current?.focus();
  }, []);

  return (
    <section
      aria-labelledby="success-title"
      aria-describedby="success-description"
      aria-modal="true"
      className={styles.successModalOverlay}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          onClose();
        }
      }}
      ref={modalRef}
      role="dialog"
      tabIndex={-1}
    >
      <div
        className={styles.successModal}
      >
        <div className={styles.successBadge}>
          <div className={styles.successCheckWrapper}>
            <svg
              aria-hidden="true"
              className={styles.successCheck}
              width="64"
              height="64"
              viewBox="0 0 64 64"
              fill="none"
            >
              <circle
                className={styles.successRing}
                cx="32"
                cy="32"
                r="29"
                pathLength="100"
                stroke="var(--color-green)"
                strokeWidth="3"
              />
              <path
                className={styles.successTick}
                d="M21 32.5 L29 40.5 L43 26.5"
                stroke="var(--color-green)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength="100"
              />
            </svg>
          </div>
        </div>

        <div className={styles.successContent}>
          <h2 className={styles.successTitle} id="success-title">
            ¡Registro exitoso!
          </h2>
          <p className={styles.successSubtitle} id="success-description">
            Tu negocio ha sido creado correctamente.
          </p>
        </div>

        <footer className={styles.successFooter}>
          <Button
            className={styles.successButton}
            onClick={onClose}
            size="lg"
            type="button"
            variant="primary"
          >
            Aceptar
            <ArrowRight aria-hidden="true" size={16} />
          </Button>
        </footer>
      </div>
    </section>
  );
}
