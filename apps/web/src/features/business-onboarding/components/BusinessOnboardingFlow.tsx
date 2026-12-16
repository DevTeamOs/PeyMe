"use client";

import Link from "next/link";
import { useState } from "react";

import { TopbarTitleOverride } from "@/shared/components/navigation/TopbarTitle";

import { useCreateBusiness } from "../hooks/useCreateBusiness";
import { CreateBusinessEmptyState } from "./CreateBusinessEmptyState";
import { CreateBusinessForm } from "./CreateBusinessForm";
import styles from "../business-onboarding.module.css";

/**
 * Alta de negocio: estado vacío, formulario y confirmación.
 * La barra superior muestra el título de la ruta; con el formulario abierto se
 * ajusta al nombre del paso.
 */
export function BusinessOnboardingFlow() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { business, createBusiness, error, isSubmitting } = useCreateBusiness();

  if (business) {
    return (
      <section
        aria-labelledby="business-created-title"
        className={styles.emptyState}
      >
        <h1 className={styles.title} id="business-created-title">
          ¡Negocio creado!
        </h1>
        <p className={styles.description} role="status">
          {business.nombreNegocio} ya está registrado en PayMe.
        </p>
        <Link className={styles.successLink} href="/dashboard">
          Ir al dashboard
        </Link>
      </section>
    );
  }

  if (!isFormOpen) {
    return <CreateBusinessEmptyState onCreate={() => setIsFormOpen(true)} />;
  }

  return (
    <>
      <TopbarTitleOverride>Acerca de tu negocio</TopbarTitleOverride>
      <div className={styles.card}>
        <CreateBusinessForm
          error={error}
          isSubmitting={isSubmitting}
          onSubmit={createBusiness}
        />
      </div>
    </>
  );
}
