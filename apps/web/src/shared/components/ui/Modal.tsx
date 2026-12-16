"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import styles from "./Modal.module.css";

type ModalProps = {
  /** Controla la apertura del diálogo. */
  open: boolean;
  /** Se llama al cerrar con Escape, con el fondo o con una acción interna. */
  onClose: () => void;
  /** id del título que nombra al diálogo. */
  labelledBy: string;
  /** id del texto que describe al diálogo. */
  describedBy?: string;
  children: ReactNode;
};

/**
 * Diálogo modal de PayMe. Se apoya en `<dialog>` nativo para heredar el foco
 * atrapado, el cierre con Escape y el retorno del foco al abrir la capa.
 */
export function Modal({
  children,
  describedBy,
  labelledBy,
  onClose,
  open,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    return () => {
      body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <dialog
      aria-describedby={describedBy}
      aria-labelledby={labelledBy}
      className={styles.dialog}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      ref={dialogRef}
    >
      <div className={styles.panel}>{children}</div>
    </dialog>
  );
}
