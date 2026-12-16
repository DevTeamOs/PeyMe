"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Banknote,
  CreditCard,
  Landmark,
  CircleDollarSign,
  MessageSquareExclamationPoint,
} from "lucide-react";

import { Button } from "@/shared/components/ui/Button";

import styles from "../business-onboarding.module.css";

export const PAYMENT_METHODS = [
  {
    value: "card",
    label: "Tarjeta",
    description: "Crédito y débito",
    Icon: CreditCard,
  },
  {
    value: "transfer",
    label: "Transferencia",
    description: "Pagos a tu cuenta bancaria",
    Icon: Landmark,
  },
  {
    value: "cash",
    label: "Efectivo",
    description: "Cobro por depósito",
    Icon: CircleDollarSign,
  },
  {
    value: "codi",
    label: "CoDi",
    description: "Pagos inmediatos con CoDi",
    Icon: Banknote,
  },
] as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[number]["value"];

export function PaymentMethodsForm({
  onContinue,
}: {
  onContinue: (methods: PaymentMethod[]) => void;
}) {
  const [selectedMethods, setSelectedMethods] = useState<PaymentMethod[]>([]);

  const toggleMethod = (value: PaymentMethod) => {
    setSelectedMethods((current) =>
      current.includes(value)
        ? current.filter((method) => method !== value)
        : [...current, value],
    );
  };

  const handleContinue = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onContinue(selectedMethods);
  };

  return (
    <form className={styles.form} onSubmit={handleContinue}>
      <header>
        <h1 className={styles.formHeading}>Métodos de cobro</h1>
        <p className={styles.formIntro}>
          Elige cómo te gustaría recibir los pagos de tus clientes.
        </p>
        <p className={styles.notice}>
          <MessageSquareExclamationPoint
            aria-hidden="true"
            className={styles.noticeIcon}
          />
          Seleccionar un método no lo activa. Esta vista no conecta cuentas ni
          procesa pagos.
        </p>
      </header>

      <div
        aria-label="Métodos de cobro"
        className={styles.paymentMethods}
        role="group"
      >
        {PAYMENT_METHODS.map(({ description, Icon, label, value }) => (
          <label className={styles.paymentOption} key={value}>
            <Icon aria-hidden="true" className={styles.paymentIcon} />
            <span className={styles.paymentCopy}>
              <span className={styles.paymentTitle}>{label}</span>
              <span className={styles.paymentDescription}>{description}</span>
            </span>
            <input
              checked={selectedMethods.includes(value)}
              onChange={() => toggleMethod(value)}
              type="checkbox"
              value={value}
            />
          </label>
        ))}
      </div>

      <div className={styles.paymentSetupSection}>
        <div aria-live="polite" className={styles.paymentSetup}>
          Configuración del método de pago
        </div>
      </div>

      <div className={styles.formFooter}>
        <Button className={styles.submitButton} type="submit">
          Continuar
          <ArrowRight aria-hidden="true" size={16} strokeWidth={2} />
        </Button>
      </div>
    </form>
  );
}
